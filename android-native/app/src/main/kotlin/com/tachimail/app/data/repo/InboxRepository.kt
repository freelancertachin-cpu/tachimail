package com.tachimail.app.data.repo

import com.tachimail.app.core.common.Clock
import com.tachimail.app.data.db.Keys
import com.tachimail.app.data.db.ReadStateDao
import com.tachimail.app.data.db.ReadStateEntity
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.MailException
import com.tachimail.app.data.provider.MessageBody
import com.tachimail.app.data.provider.MessageSummary
import com.tachimail.app.data.provider.ProviderChain
import com.tachimail.app.data.provider.toMailException
import com.tachimail.app.domain.polling.PollBackoff
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharedFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asSharedFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withTimeoutOrNull
import javax.inject.Inject
import javax.inject.Singleton

data class InboxMessage(
    val summary: MessageSummary,
    val receivedAtMs: Long,
    val read: Boolean,
) { val id: String get() = summary.id }

data class InboxState(
    val inboxAddress: String? = null,
    val messages: List<InboxMessage> = emptyList(),
    val loadedOnce: Boolean = false,
    val refreshing: Boolean = false,
    val lastUpdatedMs: Long? = null,
    val error: ErrorKind? = null,
)

/** Emitted when messages not seen before arrive (never on the first load of an inbox). */
data class NewMailEvent(val inboxAddress: String, val messages: List<MessageSummary>)

@Singleton
class InboxRepository @Inject constructor(
    private val chain: ProviderChain,
    private val session: SessionRepository,
    private val readDao: ReadStateDao,
    private val settings: SettingsRepository,
    private val connectivity: Connectivity,
    private val clock: Clock,
) {
    private val _state = MutableStateFlow(InboxState())
    val state: StateFlow<InboxState> = _state.asStateFlow()

    private val _newMail = MutableSharedFlow<NewMailEvent>(extraBufferCapacity = 8)
    val newMail: SharedFlow<NewMailEvent> = _newMail.asSharedFlow()

    private val pollMutex = Mutex()
    private val wake = Channel<Unit>(Channel.CONFLATED)
    private val backoff = PollBackoff()

    // Per-inbox in-memory bookkeeping (never persisted: ids only, no content).
    private var seen = HashSet<String>()
    private var firstSeen = HashMap<String, Long>()
    private var raw: List<MessageSummary> = emptyList()
    private var readKeys: Set<String> = emptySet()
    private var memoryRead = HashSet<String>() // used when history is off
    private var everSawOk = false
    private var firstLoad = true

    /** Runs until cancelled. Collect it while the app is visible (repeatOnLifecycle(STARTED)). */
    suspend fun pollWhileActive() = coroutineScope {
        session.state.map { it.activeInbox }.distinctUntilChanged().collectLatest { inbox ->
            resetFor(inbox)
            if (inbox != null) {
                launch { observeReadState(inbox) }
                runLoop(inbox)
            }
        }
    }

    fun refreshNow() { wake.trySend(Unit) }

    private suspend fun runLoop(inbox: InboxHandle) {
        while (true) {
            if (!connectivity.isOnline()) {
                _state.value = _state.value.copy(error = ErrorKind.OFFLINE, refreshing = false)
                // Wait for connectivity to return (or a manual refresh) instead of hammering a dead network.
                withTimeoutOrNull(30_000) { connectivity.changes().first { it } }
            }
            val retryAfter = pollOnce(inbox)
            withTimeoutOrNull(backoff.nextDelayMs(retryAfter)) { wake.receive() }
        }
    }

    /** @return a minimum extra delay (ms) requested by the failure, if any. */
    private suspend fun pollOnce(inbox: InboxHandle): Long? = pollMutex.withLock {
        _state.value = _state.value.copy(refreshing = true)
        try {
            val result = chain.provider(inbox.provider).listMessages(inbox)
            chain.recordSuccess(inbox.provider)
            backoff.onSuccess()
            if (!result.inboxMissing) everSawOk = true
            if (result.inboxMissing && everSawOk && clock.now() < inbox.expiresAtMs) {
                // It existed before and is gone before its time ran out. A never-seen 404 stays "empty",
                // exactly like the website, because NenzMail's behaviour for a brand-new inbox is unverified.
                session.markUnavailable(); return@withLock null
            }
            applyList(inbox, result.messages)
            null
        } catch (e: CancellationException) {
            throw e
        } catch (e: Exception) {
            val me = e.toMailException()
            backoff.onFailure()
            chain.recordFailure(inbox.provider)
            if (me.kind == ErrorKind.GONE) { session.markUnavailable(); return@withLock null }
            _state.value = _state.value.copy(error = me.kind, refreshing = false)
            if (me.kind == ErrorKind.RATE_LIMITED) 1_000L else null // mail.tm docs: delay by one second on 429
        }
    }

    private fun applyList(inbox: InboxHandle, list: List<MessageSummary>) {
        val now = clock.now()
        val fresh = list.filter { seen.add(it.id) }
        if (!firstLoad && fresh.isNotEmpty()) _newMail.tryEmit(NewMailEvent(inbox.address, fresh))
        firstLoad = false
        raw = list
        list.forEach { if (it.receivedAtMs == null) firstSeen.getOrPut(it.id) { now } }
        _state.value = _state.value.copy(
            inboxAddress = inbox.address, loadedOnce = true, refreshing = false, lastUpdatedMs = now, error = null,
            messages = project(inbox),
        )
    }

    private fun project(inbox: InboxHandle): List<InboxMessage> = raw.map {
        val key = Keys.messageKey(inbox.provider.name, inbox.address, it.id)
        InboxMessage(it, it.receivedAtMs ?: firstSeen[it.id] ?: clock.now(), read = key in readKeys || key in memoryRead)
    }.sortedByDescending { it.receivedAtMs }

    private suspend fun observeReadState(inbox: InboxHandle) {
        readDao.observeKeys(Keys.inboxKey(inbox.provider.name, inbox.address)).collectLatest { keys ->
            readKeys = keys.toSet()
            if (_state.value.loadedOnce) _state.value = _state.value.copy(messages = project(inbox))
        }
    }

    private fun resetFor(inbox: InboxHandle?) {
        seen = HashSet(); firstSeen = HashMap(); raw = emptyList(); readKeys = emptySet(); memoryRead = HashSet()
        everSawOk = false; firstLoad = true; backoff.onSuccess()
        _state.value = InboxState(inboxAddress = inbox?.address)
    }

    suspend fun markRead(inbox: InboxHandle, messageId: String) {
        val key = Keys.messageKey(inbox.provider.name, inbox.address, messageId)
        if (settings.settings.first().keepHistory) {
            readDao.mark(ReadStateEntity(key, Keys.inboxKey(inbox.provider.name, inbox.address), clock.now()))
        } else {
            memoryRead.add(key)
            _state.value = _state.value.copy(messages = project(inbox))
        }
    }

    /** Body is fetched into memory only and returned to the caller; it is never stored. */
    @Throws(MailException::class)
    suspend fun loadBody(inbox: InboxHandle, messageId: String): MessageBody =
        try { chain.provider(inbox.provider).fetchMessage(inbox, messageId) } catch (e: CancellationException) { throw e } catch (e: Exception) { throw e.toMailException() }

    fun observeUnread(): Flow<Int> = state.map { s -> s.messages.count { !it.read } }.distinctUntilChanged()
}
