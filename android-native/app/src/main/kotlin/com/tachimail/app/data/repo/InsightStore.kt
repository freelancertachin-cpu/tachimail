package com.tachimail.app.data.repo

import com.tachimail.app.data.provider.MessageBody
import com.tachimail.app.domain.extract.Level
import com.tachimail.app.domain.extract.MailInput
import com.tachimail.app.domain.extract.OtpExtractor
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.async
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.sync.withPermit

/** What the inbox list needs to know about a message. Held in memory only; never written to disk. */
data class Insight(val hasCode: Boolean, val level: Level?, val code: String?)

data class SyncItem(val id: String, val fromAddress: String, val fromName: String, val subject: String, val receivedAtMs: Long)

/**
 * In-memory cache of per-message code detection for the active inbox. Bodies are fetched with bounded concurrency
 * (at most [concurrency] at once, newest [maxMessages] only), analysed, and then dropped; only the small [Insight] is kept.
 * A message whose body cannot be fetched is retried on later syncs, at most [maxAttempts] times.
 */
class InsightStore(
    private val concurrency: Int = 3,
    private val maxMessages: Int = 50,
    private val maxAttempts: Int = 3,
    private val analyze: (SyncItem, MessageBody) -> Insight = ::defaultAnalyze,
) {
    private val _insights = MutableStateFlow<Map<String, Insight>>(emptyMap())
    val insights: StateFlow<Map<String, Insight>> = _insights.asStateFlow()
    private var address: String? = null
    private val attempts = HashMap<String, Int>()

    /** [items] newest first. [fetch] returns the message body or throws. */
    suspend fun sync(forAddress: String?, items: List<SyncItem>, fetch: suspend (String) -> MessageBody) {
        if (forAddress != address) { address = forAddress; attempts.clear(); _insights.value = emptyMap() }
        if (forAddress == null) return
        val wanted = items.take(maxMessages)
        val todo = wanted.filter { it.id !in _insights.value && (attempts[it.id] ?: 0) < maxAttempts }
        if (todo.isEmpty()) return
        val gate = Semaphore(concurrency)
        coroutineScope {
            todo.map { item ->
                async {
                    gate.withPermit {
                        try {
                            val insight = analyze(item, fetch(item.id))
                            if (address == forAddress) _insights.value = _insights.value + (item.id to insight)
                        } catch (e: CancellationException) { throw e } catch (e: Exception) {
                            attempts[item.id] = (attempts[item.id] ?: 0) + 1
                        }
                    }
                }
            }.forEach { it.await() }
        }
    }

    fun clear() { address = null; attempts.clear(); _insights.value = emptyMap() }

    companion object {
        fun defaultAnalyze(item: SyncItem, body: MessageBody): Insight {
            val a = OtpExtractor.analyze(MailInput(item.subject, body.html, body.text, item.fromAddress, item.fromName, item.receivedAtMs))
            return Insight(a.otp != null, a.otp?.level, a.otp?.code)
        }
    }
}
