package com.tachimail.app.data.repo

import com.tachimail.app.core.common.Clock
import com.tachimail.app.core.security.TokenVault
import com.tachimail.app.data.db.AddressHistoryEntity
import com.tachimail.app.data.db.HistoryDao
import com.tachimail.app.data.db.Keys
import com.tachimail.app.data.db.ReadStateDao
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.provider.AllProvidersFailedException
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ProviderChain
import com.tachimail.app.data.provider.ProviderId
import com.tachimail.app.di.ApplicationScope
import com.tachimail.app.domain.session.ExpiryPolicy
import com.tachimail.app.domain.session.Phase
import com.tachimail.app.domain.session.SessionState
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import javax.inject.Inject
import javax.inject.Singleton

const val HISTORY_MAX = 5 // same as the website's RC_MAX

@Singleton
class SessionRepository @Inject constructor(
    private val chain: ProviderChain,
    private val store: SessionStore,
    private val vault: TokenVault,
    private val history: HistoryDao,
    private val readState: ReadStateDao,
    private val settings: SettingsRepository,
    private val clock: Clock,
    @ApplicationScope private val scope: CoroutineScope,
) {
    private val _state = MutableStateFlow(SessionState())
    val state: StateFlow<SessionState> = _state.asStateFlow()

    private val lock = Mutex()
    private var createJob: Job? = null
    private var expiryJob: Job? = null

    /** Restores the stored session on cold start. Never touches the network. */
    suspend fun restore() = lock.withLock {
        if (_state.value.phase != Phase.LOADING) return@withLock
        val stored = runCatching { store.load() }.getOrNull()
        if (stored == null) { _state.value = SessionState(Phase.IDLE); return@withLock }
        if (ExpiryPolicy.isExpired(clock.now(), stored.inbox.expiresAtMs)) {
            cleanup(stored.inbox)
            store.clearCurrent()
            _state.value = SessionState(Phase.EXPIRED, stored.inbox, stored.usedFallback)
        } else {
            activateLocked(stored.inbox, stored.usedFallback)
        }
        pruneExpiredHistory()
    }

    fun createNew() {
        if (createJob?.isActive == true) return
        createJob = scope.launch {
            val previous = _state.value
            _state.value = previous.copy(creating = true, error = null)
            try {
                val out = chain.createInbox()
                lock.withLock {
                    // The new inbox replaces the old one only after it exists (website cleared first; this is gentler).
                    previous.inbox?.let { old -> retire(old) }
                    store.save(out.inbox, out.usedFallback)
                    if (settings.settings.first().keepHistory) rememberInHistory(out.inbox)
                    activateLocked(out.inbox, out.usedFallback)
                }
            } catch (e: CancellationException) {
                _state.value = previous.copy(creating = false)
                throw e
            } catch (e: AllProvidersFailedException) {
                failCreate(previous, summarize(e))
            } catch (e: Exception) {
                failCreate(previous, ErrorKind.UNKNOWN)
            }
        }
    }

    /** Keep a still-active inbox usable and just report the error; otherwise show the failed state. */
    private fun failCreate(previous: SessionState, kind: ErrorKind) {
        _state.value = if (previous.phase == Phase.ACTIVE) previous.copy(creating = false, error = kind)
        else SessionState(Phase.CREATE_FAILED, previous.inbox, previous.usedFallback, kind)
    }

    fun cancelCreate() { createJob?.cancel() }

    enum class ActivateResult { OK, NOT_FOUND, EXPIRED, TOKEN_MISSING }

    /** Re-opens an unexpired address from history. Requires its token to still be in the vault (if it needs one). */
    suspend fun activate(address: String, providerName: String): Boolean = activateDetailed(address, providerName) == ActivateResult.OK

    suspend fun activateDetailed(address: String, providerName: String): ActivateResult = lock.withLock {
        val provider = ProviderId.fromName(providerName) ?: return ActivateResult.NOT_FOUND
        val e = history.find(address, providerName) ?: return ActivateResult.NOT_FOUND
        if (ExpiryPolicy.isExpired(clock.now(), e.expiresAt)) return ActivateResult.EXPIRED
        val token = vault.get(TokenVault.keyFor(providerName, address))
        if (provider != ProviderId.NENZ && token == null) return ActivateResult.TOKEN_MISSING
        val previous = _state.value.activeInbox
        val inbox = InboxHandle(provider, address, token, e.expiresAt, e.expiryAssumed)
        store.save(inbox, provider != ProviderId.NENZ)
        history.touch(address, providerName, clock.now())
        // Leaving another live inbox: apply the same retention rule as createNew() so its token cannot linger without a history row.
        if (previous != null && !(previous.address == address && previous.provider.name == providerName)) retire(previous)
        activateLocked(inbox, provider != ProviderId.NENZ)
        ActivateResult.OK
    }

    /** Removes one remembered address from this device. Refuses the active inbox. Returns false when nothing was removed. */
    suspend fun forgetAddress(address: String, providerName: String): Boolean = lock.withLock {
        val active = _state.value.activeInbox
        if (active != null && active.address == address && active.provider.name == providerName) return false
        if (history.find(address, providerName) == null) return false
        vault.remove(TokenVault.keyFor(providerName, address))
        readState.deleteForInbox(Keys.inboxKey(providerName, address))
        history.delete(address, providerName)
        true
    }

    /** A poll proved the inbox is gone although its time has not run out. */
    suspend fun markUnavailable() = lock.withLock {
        val inbox = _state.value.activeInbox ?: return@withLock
        expiryJob?.cancel()
        cleanup(inbox)
        store.clearCurrent()
        _state.value = SessionState(Phase.UNAVAILABLE, inbox)
    }

    /** Dismisses an expired/unavailable/failed state back to the empty state. */
    fun dismiss() {
        val cur = _state.value
        if (cur.phase in setOf(Phase.EXPIRED, Phase.UNAVAILABLE, Phase.CREATE_FAILED)) {
            _state.value = SessionState(Phase.IDLE)
        } else if (cur.error != null) {
            _state.value = cur.copy(error = null)
        }
    }

    /** "Clear all local data": session, tokens, history, read state. Settings are kept. */
    suspend fun clearAll() = lock.withLock {
        createJob?.cancel(); expiryJob?.cancel()
        store.clearCurrent(); vault.clear(); history.clear(); readState.clear()
        _state.value = SessionState(Phase.IDLE)
    }

    /** Removes recent addresses and read status. The active inbox keeps working (its token stays in the vault). */
    suspend fun clearHistory() = lock.withLock {
        val active = _state.value.activeInbox
        history.all().forEach {
            val isActive = active != null && it.address == active.address && it.provider == active.provider.name
            if (!isActive) vault.remove(TokenVault.keyFor(it.provider, it.address))
        }
        history.clear()
        readState.clear()
    }

    // ---- internals ----

    private fun activateLocked(inbox: InboxHandle, usedFallback: Boolean) {
        _state.value = SessionState(Phase.ACTIVE, inbox, usedFallback)
        scheduleExpiry(inbox)
    }

    private fun scheduleExpiry(inbox: InboxHandle) {
        expiryJob?.cancel()
        expiryJob = scope.launch {
            val wait = (inbox.expiresAtMs - clock.now()).coerceAtLeast(0)
            delay(wait)
            lock.withLock {
                val cur = _state.value
                if (cur.phase == Phase.ACTIVE && cur.inbox?.address == inbox.address) {
                    cleanup(inbox); store.clearCurrent()
                    _state.value = SessionState(Phase.EXPIRED, inbox, cur.usedFallback)
                }
            }
        }
    }

    private suspend fun retire(old: InboxHandle) {
        val keep = settings.settings.first().keepHistory
        if (!keep) {
            runCatching { chain.provider(old.provider).takeIf { it.capabilities.supportsDelete }?.deleteInbox(old) }
            cleanup(old)
        } else if (history.find(old.address, old.provider.name) == null) {
            cleanup(old) // not remembered, so nothing can reopen it: drop its token and read state now
        } // else: the history row keeps its token until the address expires, so it can be reopened
    }

    private suspend fun cleanup(inbox: InboxHandle) {
        vault.remove(TokenVault.keyFor(inbox.provider.name, inbox.address))
        readState.deleteForInbox(Keys.inboxKey(inbox.provider.name, inbox.address))
    }

    private suspend fun rememberInHistory(inbox: InboxHandle) {
        val now = clock.now()
        history.upsert(AddressHistoryEntity(
            address = inbox.address, provider = inbox.provider.name, createdAt = now,
            expiresAt = inbox.expiresAtMs, expiryAssumed = inbox.expiryAssumed, lastOpenedAt = now,
        ))
        history.trim(HISTORY_MAX)
    }

    /** Tokens and read state of expired addresses are dropped; the address rows stay (marked expired in the UI). */
    private suspend fun pruneExpiredHistory() {
        val now = clock.now()
        history.all().filter { ExpiryPolicy.isExpired(now, it.expiresAt) }.forEach {
            vault.remove(TokenVault.keyFor(it.provider, it.address))
            readState.deleteForInbox(Keys.inboxKey(it.provider, it.address))
        }
    }

    private fun summarize(e: AllProvidersFailedException): ErrorKind {
        val kinds = e.attempts.mapNotNull { it.error }
        return kinds.firstOrNull { it == ErrorKind.RATE_LIMITED || it == ErrorKind.PROVIDER_DOWN } ?: kinds.lastOrNull() ?: ErrorKind.UNKNOWN
    }
}
