package com.tachimail.app.data.provider

import com.google.common.truth.Truth.assertThat
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.test.runTest
import org.junit.Test

class FakeProvider(
    override val id: ProviderId,
    private val result: () -> InboxHandle,
) : MailProvider {
    var calls = 0
    override val capabilities = ProviderCapabilities(supportsDelete = false)
    override suspend fun createInbox(): InboxHandle { calls++; return result() }
    override suspend fun listMessages(inbox: InboxHandle) = ListResult(emptyList())
    override suspend fun fetchMessage(inbox: InboxHandle, messageId: String) = MessageBody(null, null)
}

fun handle(p: ProviderId, addr: String = "a@${p.name.lowercase()}.t") = InboxHandle(p, addr, null, 1, false)
fun fail(kind: ErrorKind): () -> InboxHandle = { throw MailException(kind) }

class ProviderChainTest {
    private val clock = FixedClock()
    private fun chain(n: FakeProvider, m: FakeProvider, g: FakeProvider) = ProviderChain(listOf(n, m, g), clock)

    @Test fun primaryWinsWhenHealthy() = runTest {
        val n = FakeProvider(ProviderId.NENZ) { handle(ProviderId.NENZ) }
        val m = FakeProvider(ProviderId.MAILTM) { handle(ProviderId.MAILTM) }
        val g = FakeProvider(ProviderId.GUERRILLA) { handle(ProviderId.GUERRILLA) }
        val out = chain(n, m, g).createInbox()
        assertThat(out.inbox.provider).isEqualTo(ProviderId.NENZ)
        assertThat(out.usedFallback).isFalse()
        assertThat(m.calls).isEqualTo(0); assertThat(g.calls).isEqualTo(0)
    }

    @Test fun fallsBackInOwnerOrder() = runTest {
        val n = FakeProvider(ProviderId.NENZ, fail(ErrorKind.PROVIDER_DOWN))
        val m = FakeProvider(ProviderId.MAILTM, fail(ErrorKind.RATE_LIMITED))
        val g = FakeProvider(ProviderId.GUERRILLA) { handle(ProviderId.GUERRILLA) }
        val out = chain(n, m, g).createInbox()
        assertThat(out.inbox.provider).isEqualTo(ProviderId.GUERRILLA)
        assertThat(out.usedFallback).isTrue()
        assertThat(out.attempts.map { it.provider to it.error }).containsExactly(
            ProviderId.NENZ to ErrorKind.PROVIDER_DOWN, ProviderId.MAILTM to ErrorKind.RATE_LIMITED, ProviderId.GUERRILLA to null,
        ).inOrder()
    }

    @Test fun mailTmIsFirstFallback() = runTest {
        val n = FakeProvider(ProviderId.NENZ, fail(ErrorKind.NETWORK))
        val m = FakeProvider(ProviderId.MAILTM) { handle(ProviderId.MAILTM) }
        val g = FakeProvider(ProviderId.GUERRILLA) { handle(ProviderId.GUERRILLA) }
        assertThat(chain(n, m, g).createInbox().inbox.provider).isEqualTo(ProviderId.MAILTM)
        assertThat(g.calls).isEqualTo(0)
    }

    @Test fun unexpectedExceptionsCountAsFailureAndFallBack() = runTest {
        val n = FakeProvider(ProviderId.NENZ) { throw IllegalStateException("boom") }
        val m = FakeProvider(ProviderId.MAILTM) { handle(ProviderId.MAILTM) }
        val g = FakeProvider(ProviderId.GUERRILLA) { handle(ProviderId.GUERRILLA) }
        val out = chain(n, m, g).createInbox()
        assertThat(out.inbox.provider).isEqualTo(ProviderId.MAILTM)
        assertThat(out.attempts.first().error).isEqualTo(ErrorKind.UNKNOWN)
    }

    @Test fun allFailingThrowsWithEveryAttempt() = runTest {
        val n = FakeProvider(ProviderId.NENZ, fail(ErrorKind.NETWORK))
        val m = FakeProvider(ProviderId.MAILTM, fail(ErrorKind.PROVIDER_DOWN))
        val g = FakeProvider(ProviderId.GUERRILLA, fail(ErrorKind.MALFORMED))
        val e = runCatching { chain(n, m, g).createInbox() }.exceptionOrNull() as AllProvidersFailedException
        assertThat(e.attempts.map { it.error }).containsExactly(ErrorKind.NETWORK, ErrorKind.PROVIDER_DOWN, ErrorKind.MALFORMED).inOrder()
    }

    @Test fun openBreakerDeprioritisesButNeverSkipsEntirely() = runTest {
        val n = FakeProvider(ProviderId.NENZ, fail(ErrorKind.PROVIDER_DOWN))
        val m = FakeProvider(ProviderId.MAILTM) { handle(ProviderId.MAILTM) }
        val g = FakeProvider(ProviderId.GUERRILLA) { handle(ProviderId.GUERRILLA) }
        val c = chain(n, m, g)
        repeat(3) { c.recordFailure(ProviderId.NENZ) }
        val out = c.createInbox()
        assertThat(out.inbox.provider).isEqualTo(ProviderId.MAILTM)
        assertThat(n.calls).isEqualTo(0)
        val allDown = chain(FakeProvider(ProviderId.NENZ, fail(ErrorKind.NETWORK)), FakeProvider(ProviderId.MAILTM, fail(ErrorKind.NETWORK)), FakeProvider(ProviderId.GUERRILLA, fail(ErrorKind.NETWORK)))
        repeat(3) { ProviderId.entries.forEach(allDown::recordFailure) }
        val e = runCatching { allDown.createInbox() }.exceptionOrNull() as AllProvidersFailedException
        assertThat(e.attempts).hasSize(3)
    }

    @Test fun breakerClosesAfterCooldownAndSuccessResetsStreak() {
        val b = CircuitBreaker(clock, threshold = 3, openMs = 60_000)
        repeat(3) { b.onFailure() }
        assertThat(b.isOpen()).isTrue()
        clock.t += 60_001
        assertThat(b.isOpen()).isFalse()
        b.onFailure(); b.onSuccess(); b.onFailure(); b.onFailure()
        assertThat(b.isOpen()).isFalse()
    }

    @Test fun cancellationIsNotSwallowed() = runTest {
        val n = FakeProvider(ProviderId.NENZ) { throw CancellationException("cancel") }
        val m = FakeProvider(ProviderId.MAILTM) { handle(ProviderId.MAILTM) }
        val g = FakeProvider(ProviderId.GUERRILLA) { handle(ProviderId.GUERRILLA) }
        val e = runCatching { chain(n, m, g).createInbox() }.exceptionOrNull()
        assertThat(e).isInstanceOf(CancellationException::class.java)
        assertThat(m.calls).isEqualTo(0)
    }
}
