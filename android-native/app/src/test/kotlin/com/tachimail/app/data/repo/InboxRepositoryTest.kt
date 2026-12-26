package com.tachimail.app.data.repo

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.core.common.Clock
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ListResult
import com.tachimail.app.data.provider.MessageSummary
import com.tachimail.app.data.provider.ProviderId
import com.tachimail.app.domain.session.Phase
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.toList
import kotlinx.coroutines.launch
import kotlinx.coroutines.test.TestScope
import kotlinx.coroutines.test.advanceTimeBy
import kotlinx.coroutines.test.advanceUntilIdle
import kotlinx.coroutines.test.currentTime
import kotlinx.coroutines.test.runCurrent
import kotlinx.coroutines.test.runTest
import org.junit.Test

private const val BASE = 1_700_000_000_000L

@OptIn(ExperimentalCoroutinesApi::class)
class InboxRepositoryTest {
    private fun msg(id: String, t: Long? = BASE) = MessageSummary(id, "$id@x.t", "N$id", "Subject $id", t)
    private fun ok(vararg m: MessageSummary) = { ListResult(m.toList()) }

    private class Rig(val env: Env, val provider: ScriptedProvider, val conn: FakeConnectivity, val inbox: InboxRepository)

    private fun TestScope.rig(online: Boolean = true, build: ScriptedProvider.() -> Unit): Rig {
        val clock = Clock { BASE + testScheduler.currentTime }
        val p = ScriptedProvider(ProviderId.NENZ).apply {
            createScript += { InboxHandle(ProviderId.NENZ, "me@n.t", null, clock.now() + 3_600_000, false) }
            build()
        }
        val env = Env(backgroundScope, clock, listOf(p))
        val conn = FakeConnectivity(online)
        val inbox = InboxRepository(env.chain, env.session, env.read, env.settings, conn, clock)
        backgroundScope.launch { inbox.pollWhileActive() }
        return Rig(env, p, conn, inbox)
    }

    private suspend fun TestScope.start(r: Rig) { r.env.session.restore(); r.env.session.createNew(); runCurrent() }

    @Test fun firstLoadIsSilentLaterArrivalsEmitEvent() = runTest {
        val r = rig { listScript += ok(msg("a")); listScript += ok(msg("a"), msg("b")) }
        val events = mutableListOf<List<String>>()
        backgroundScope.launch { r.inbox.newMail.collect { events += it.messages.map { m -> m.id } } }
        start(r)
        assertThat(r.inbox.state.value.messages.map { it.id }).containsExactly("a")
        assertThat(events).isEmpty()
        advanceTimeBy(10_000); runCurrent()
        assertThat(r.inbox.state.value.messages.map { it.id }).containsExactly("a", "b")
        assertThat(events).containsExactly(listOf("b"))
        advanceTimeBy(10_000); runCurrent()
        assertThat(events).hasSize(1) // already seen: no duplicate alert
    }

    @Test fun newestFirstAndUnparseableDatesKeepFirstSeenTime() = runTest {
        val r = rig { listScript += ok(msg("old", BASE - 5000), msg("new", BASE - 1000), msg("nodate", null)) }
        start(r)
        val ids = r.inbox.state.value.messages.map { it.id }
        assertThat(ids.first()).isEqualTo("nodate") // first-seen = now, newest
        assertThat(ids).containsExactly("nodate", "new", "old").inOrder()
        advanceTimeBy(60_000); runCurrent()
        assertThat(r.inbox.state.value.messages.map { it.id }).containsExactly("nodate", "new", "old").inOrder()
        val firstSeenTime = r.inbox.state.value.messages.first().receivedAtMs
        advanceTimeBy(60_000); runCurrent()
        assertThat(r.inbox.state.value.messages.first().receivedAtMs).isEqualTo(firstSeenTime) // stable
    }

    @Test fun errorIsShownThenClearedOnRecovery() = runTest {
        val r = rig { listScript += failing(ErrorKind.NETWORK); listScript += ok(msg("a")) }
        start(r)
        assertThat(r.inbox.state.value.error).isEqualTo(ErrorKind.NETWORK)
        assertThat(r.inbox.state.value.loadedOnce).isFalse()
        advanceTimeBy(10_000); runCurrent()
        assertThat(r.inbox.state.value.error).isNull()
        assertThat(r.inbox.state.value.messages).hasSize(1)
    }

    @Test fun repeatedFailuresSlowPollingTo30s() = runTest {
        val r = rig { listScript += failing(ErrorKind.PROVIDER_DOWN) }
        start(r)
        advanceTimeBy(30_000); runCurrent() // three failures within ~30 s at 8 s cadence
        val callsAfter30s = r.provider.listCalls
        assertThat(callsAfter30s).isAtLeast(3)
        advanceTimeBy(20_000); runCurrent()
        assertThat(r.provider.listCalls - callsAfter30s).isAtMost(1) // now ~30 s apart
    }

    @Test fun neverSeen404StaysEmptyLikeTheWebsite() = runTest {
        val r = rig { listScript += { ListResult(emptyList(), inboxMissing = true) } }
        start(r)
        advanceTimeBy(60_000); runCurrent()
        assertThat(r.env.session.state.value.phase).isEqualTo(Phase.ACTIVE)
        assertThat(r.inbox.state.value.messages).isEmpty()
        assertThat(r.inbox.state.value.error).isNull()
    }

    @Test fun missingAfterBeingSeenBeforeExpiryMeansUnavailable() = runTest {
        val r = rig { listScript += ok(msg("a")); listScript += { ListResult(emptyList(), inboxMissing = true) } }
        start(r)
        advanceTimeBy(10_000); runCurrent()
        assertThat(r.env.session.state.value.phase).isEqualTo(Phase.UNAVAILABLE)
    }

    @Test fun goneMeansUnavailable() = runTest {
        val r = rig { listScript += failing(ErrorKind.GONE) }
        start(r)
        assertThat(r.env.session.state.value.phase).isEqualTo(Phase.UNAVAILABLE)
    }

    @Test fun offlinePausesPollingAndReportsIt() = runTest {
        val r = rig(online = false) { listScript += ok(msg("a")) }
        start(r)
        assertThat(r.provider.listCalls).isEqualTo(0)
        assertThat(r.inbox.state.value.error).isEqualTo(ErrorKind.OFFLINE)
        r.conn.set(true); runCurrent()
        assertThat(r.provider.listCalls).isAtLeast(1)
        assertThat(r.inbox.state.value.error).isNull()
    }

    @Test fun markReadPersistsAndFlipsFlag() = runTest {
        val r = rig { listScript += ok(msg("a"), msg("b")) }
        start(r)
        assertThat(r.inbox.state.value.messages.all { !it.read }).isTrue()
        r.inbox.markRead(r.env.session.state.value.inbox!!, "a"); runCurrent()
        assertThat(r.inbox.state.value.messages.first { it.id == "a" }.read).isTrue()
        assertThat(r.inbox.state.value.messages.first { it.id == "b" }.read).isFalse()
        assertThat(r.env.read.rows.value).hasSize(1)
        assertThat(r.env.read.rows.value.single().messageKey).doesNotContain("a@") // hashed, no content
    }

    @Test fun readStateStaysInMemoryWhenHistoryIsOff() = runTest {
        val r = rig { listScript += ok(msg("a")) }
        r.env.settings.setKeepHistory(false)
        start(r)
        r.inbox.markRead(r.env.session.state.value.inbox!!, "a"); runCurrent()
        assertThat(r.inbox.state.value.messages.single().read).isTrue()
        assertThat(r.env.read.rows.value).isEmpty()
    }

    @Test fun switchingInboxResetsMessages() = runTest {
        val r = rig { listScript += ok(msg("a")) }
        start(r)
        assertThat(r.inbox.state.value.messages).hasSize(1)
        r.env.session.markUnavailable(); runCurrent()
        assertThat(r.inbox.state.value.messages).isEmpty()
        assertThat(r.inbox.state.value.inboxAddress).isNull()
    }

    @Test fun loadBodyReturnsBodyWithoutStoringIt() = runTest {
        val r = rig { listScript += ok(msg("a")) }
        start(r)
        val b = r.inbox.loadBody(r.env.session.state.value.inbox!!, "a")
        assertThat(b.html).isEqualTo("<p>a</p>")
        assertThat(r.env.kv.m.values.joinToString()).doesNotContain("<p>a</p>")
    }
}
