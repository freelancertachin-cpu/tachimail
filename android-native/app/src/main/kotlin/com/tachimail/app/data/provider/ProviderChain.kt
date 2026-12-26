package com.tachimail.app.data.provider

import kotlinx.coroutines.CancellationException
import com.tachimail.app.core.common.Clock

data class ProviderAttempt(val provider: ProviderId, val error: ErrorKind?)

class AllProvidersFailedException(val attempts: List<ProviderAttempt>) :
    Exception("All providers failed: " + attempts.joinToString { "${it.provider}:${it.error}" })

data class CreateOutcome(val inbox: InboxHandle, val attempts: List<ProviderAttempt>) {
    /** True when the primary provider (NenzMail) was not the one that answered. */
    val usedFallback: Boolean get() = inbox.provider != ProviderId.NENZ
}

/**
 * Owner-mandated priority: NenzMail -> mail.tm -> GuerrillaMail.
 * Fallback happens ONLY while creating an inbox; an existing inbox stays bound to its provider.
 * A provider whose breaker is open is tried last (never skipped entirely, so a total outage still gets a real attempt).
 */
class ProviderChain(
    private val providers: List<MailProvider>,
    clock: Clock,
    private val breakers: Map<ProviderId, CircuitBreaker> = providers.associate { it.id to CircuitBreaker(clock) },
) {
    init { require(providers.isNotEmpty()) }

    fun provider(id: ProviderId): MailProvider =
        providers.first { it.id == id }

    suspend fun createInbox(): CreateOutcome {
        val attempts = mutableListOf<ProviderAttempt>()
        val (closed, open) = providers.partition { !breakers.getValue(it.id).isOpen() }
        for (p in closed + open) {
            val breaker = breakers.getValue(p.id)
            try {
                val inbox = p.createInbox()
                breaker.onSuccess()
                attempts += ProviderAttempt(p.id, null)
                return CreateOutcome(inbox, attempts)
            } catch (e: CancellationException) {
                throw e
            } catch (e: MailException) {
                breaker.onFailure(); attempts += ProviderAttempt(p.id, e.kind)
            } catch (e: Exception) {
                breaker.onFailure(); attempts += ProviderAttempt(p.id, mapUnexpected(e))
            }
        }
        throw AllProvidersFailedException(attempts)
    }

    /** Records poll-time outcomes so a dead provider is deprioritised for the next creation. */
    fun recordSuccess(id: ProviderId) = breakers.getValue(id).onSuccess()
    fun recordFailure(id: ProviderId) = breakers.getValue(id).onFailure()
}
