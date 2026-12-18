package com.tachimail.app.push

import com.tachimail.app.data.db.Keys
import com.tachimail.app.data.prefs.AppSettings
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ListResult
import com.tachimail.app.data.provider.MailException
import com.tachimail.app.data.provider.MessageSummary
import kotlinx.coroutines.CancellationException

/** Remembers, per inbox, which messages have already been seen or notified (hashed keys only; no mail content). */
interface SeenStore {
    /** null = this inbox has never been recorded. */
    suspend fun get(inboxKey: String): Set<String>?
    suspend fun put(inboxKey: String, messageKeys: Set<String>)
}

/** Process-wide "is the UI visible" flag. While visible the in-app flow alerts; background work stays silent. */
object AppVisibility { @Volatile var visible: Boolean = false }

/**
 * One background check of the active inbox. This is polling, not push: it runs when Android lets WorkManager run it
 * (about every 15 minutes or later) or when a content-free FCM wake-up arrives. It never shows mail content beyond what
 * the user's notification-detail setting allows (see [NotificationContent]).
 */
class BackgroundChecker(
    private val activeInbox: suspend () -> InboxHandle?,
    private val list: suspend (InboxHandle) -> ListResult,
    private val readKeys: suspend (InboxHandle) -> Set<String>,
    private val seen: SeenStore,
    private val settings: suspend () -> AppSettings,
    private val appVisible: () -> Boolean,
    private val notify: (InboxHandle, List<MessageSummary>, AppSettings) -> Unit,
) {
    sealed interface Outcome {
        data object Disabled : Outcome
        data object AppVisible : Outcome
        data object NoSession : Outcome
        data class Baselined(val count: Int) : Outcome
        data object NothingNew : Outcome
        data class Notified(val count: Int) : Outcome
        /** Transient failure: WorkManager may retry later. */
        data class Retry(val kind: ErrorKind) : Outcome
        /** Permanent for this inbox (gone/not found/malformed): do not retry. */
        data class GaveUp(val kind: ErrorKind) : Outcome
    }

    /** [forced] is true for an FCM wake-up, which does not need the periodic-check setting (but still needs alerts on). */
    suspend fun check(forced: Boolean): Outcome {
        val s = settings()
        if (!s.alertNewMail || !(forced || s.backgroundCheck)) return Outcome.Disabled
        if (appVisible()) return Outcome.AppVisible
        val inbox = activeInbox() ?: return Outcome.NoSession
        val listed = try { list(inbox) } catch (e: CancellationException) { throw e } catch (e: Exception) {
            val k = (e as? MailException)?.kind ?: ErrorKind.UNKNOWN
            return when (k) {
                ErrorKind.OFFLINE, ErrorKind.NETWORK, ErrorKind.PROVIDER_DOWN, ErrorKind.RATE_LIMITED, ErrorKind.UNKNOWN -> Outcome.Retry(k)
                ErrorKind.GONE, ErrorKind.NOT_FOUND, ErrorKind.MALFORMED -> Outcome.GaveUp(k)
            }
        }
        if (listed.inboxMissing) return Outcome.NothingNew
        val inboxKey = Keys.inboxKey(inbox.provider.name, inbox.address)
        fun key(m: MessageSummary) = Keys.messageKey(inbox.provider.name, inbox.address, m.id)
        val keys = listed.messages.associateBy(::key)
        val known = seen.get(inboxKey)
        // Keep the set bounded: current listing plus what we knew (newest listing wins when over the cap).
        val merged = ((known ?: emptySet()) + keys.keys).let { if (it.size > MAX_SEEN) keys.keys.toSet() else it }
        seen.put(inboxKey, merged)
        if (known == null) return Outcome.Baselined(keys.size)
        val read = readKeys(inbox)
        val fresh = keys.filter { (k, _) -> k !in known && k !in read }.values.toList()
        if (fresh.isEmpty()) return Outcome.NothingNew
        notify(inbox, fresh, s)
        return Outcome.Notified(fresh.size)
    }

    companion object { const val MAX_SEEN = 300 }
}
