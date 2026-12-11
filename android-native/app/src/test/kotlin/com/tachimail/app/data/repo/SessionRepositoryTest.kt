package com.tachimail.app.data.repo

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.core.common.Clock
import com.tachimail.app.core.security.TokenVault
import com.tachimail.app.data.db.Keys
import com.tachimail.app.data.db.ReadStateEntity
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ProviderId
import com.tachimail.app.domain.session.Phase
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.test.TestScope
import kotlinx.coroutines.test.advanceTimeBy
import kotlinx.coroutines.test.advanceUntilIdle
import kotlinx.coroutines.test.currentTime
import kotlinx.coroutines.test.runCurrent
import kotlinx.coroutines.test.runTest
import org.junit.Test

private const val BASE = 1_700_000_000_000L

@OptIn(ExperimentalCoroutinesApi::class)
class SessionRepositoryTest {
    private fun TestScope.clock() = Clock { BASE + testScheduler.currentTime }

    private fun nenz(addr: String = "n1@nenz.t", life: Long = 3_600_000, clock: Clock) =
        { InboxHandle(ProviderId.NENZ, addr, null, clock.now() + life, false) }
    private fun tm(addr: String = "m1@tm.t", clock: Clock) =
        { InboxHandle(ProviderId.MAILTM, addr, "TOK-$addr", clock.now() + 3_600_000, true) }

    private fun TestScope.env(vararg p: ScriptedProvider) = Env(backgroundScope, clock(), p.toList())

    @Test fun restoreWithNothingGoesIdle() = runTest {
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += nenz(clock = clock()) })
        e.session.restore()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.IDLE)
    }

    @Test fun createActivatesPersistsAndRemembers() = runTest {
        val c = clock()
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += nenz(clock = c) })
        e.session.restore()
        e.session.createNew(); advanceUntilIdle()
        val s = e.session.state.value
        assertThat(s.phase).isEqualTo(Phase.ACTIVE)
        assertThat(s.inbox!!.address).isEqualTo("n1@nenz.t")
        assertThat(s.usedFallback).isFalse()
        assertThat(s.creating).isFalse()
        assertThat(e.history.rows.value.map { it.address }).containsExactly("n1@nenz.t")
        assertThat(e.store.load()!!.inbox.address).isEqualTo("n1@nenz.t")
    }

    @Test fun fallbackProviderIsRecordedWithTokenInVaultOnly() = runTest {
        val c = clock()
        val n = ScriptedProvider(ProviderId.NENZ).apply { createScript += failing(ErrorKind.PROVIDER_DOWN) }
        val m = ScriptedProvider(ProviderId.MAILTM).apply { createScript += tm(clock = c) }
        val e = env(n, m)
        e.session.restore(); e.session.createNew(); advanceUntilIdle()
        val s = e.session.state.value
        assertThat(s.usedFallback).isTrue()
        assertThat(s.inbox!!.provider).isEqualTo(ProviderId.MAILTM)
        assertThat(e.vault.get(TokenVault.keyFor("MAILTM", "m1@tm.t"))).isEqualTo("TOK-m1@tm.t")
        assertThat(e.kv.m.values.joinToString()).doesNotContain("TOK-m1")
    }

    @Test fun failedCreateWithoutPreviousShowsFailedState() = runTest {
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += failing(ErrorKind.NETWORK) })
        e.session.restore(); e.session.createNew(); advanceUntilIdle()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.CREATE_FAILED)
        assertThat(e.session.state.value.error).isEqualTo(ErrorKind.NETWORK)
        e.session.dismiss()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.IDLE)
    }

    @Test fun failedCreateKeepsExistingInboxUsable() = runTest {
        val c = clock()
        val n = ScriptedProvider(ProviderId.NENZ).apply { createScript += nenz(clock = c); createScript += failing(ErrorKind.RATE_LIMITED) }
        val e = env(n)
        e.session.restore(); e.session.createNew(); advanceUntilIdle()
        e.session.createNew(); advanceUntilIdle()
        val s = e.session.state.value
        assertThat(s.phase).isEqualTo(Phase.ACTIVE)
        assertThat(s.inbox!!.address).isEqualTo("n1@nenz.t")
        assertThat(s.error).isEqualTo(ErrorKind.RATE_LIMITED)
        e.session.dismiss()
        assertThat(e.session.state.value.error).isNull()
    }

    @Test fun inboxExpiresAndSecretsAreWiped() = runTest {
        val c = clock()
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += failing(ErrorKind.NETWORK) },
            ScriptedProvider(ProviderId.MAILTM).apply { createScript += tm(clock = c) })
        e.session.restore(); e.session.createNew(); advanceUntilIdle()
        val inbox = e.session.state.value.inbox!!
        e.read.mark(ReadStateEntity("k", Keys.inboxKey("MAILTM", inbox.address), 1))
        advanceTimeBy(3_599_000); runCurrent()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.ACTIVE)
        advanceTimeBy(2_000); runCurrent()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.EXPIRED)
        assertThat(e.vault.get(TokenVault.keyFor("MAILTM", inbox.address))).isNull()
        assertThat(e.read.rows.value).isEmpty()
        assertThat(e.store.load()).isNull()
        assertThat(e.history.rows.value).hasSize(1) // the address row stays (shown as expired)
    }

    @Test fun restoreOfExpiredStoredSessionIsExpired() = runTest {
        val c = clock()
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += nenz(clock = c) })
        e.store.save(InboxHandle(ProviderId.NENZ, "old@n.t", null, BASE - 1000, false), false)
        e.session.restore()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.EXPIRED)
        assertThat(e.store.load()).isNull()
    }

    @Test fun restoreOfValidSessionReactivatesWithToken() = runTest {
        val c = clock()
        val e = env(ScriptedProvider(ProviderId.MAILTM).apply { createScript += tm(clock = c) })
        e.store.save(InboxHandle(ProviderId.MAILTM, "r@tm.t", "TOKR", BASE + 600_000, true), true)
        e.session.restore()
        val s = e.session.state.value
        assertThat(s.phase).isEqualTo(Phase.ACTIVE)
        assertThat(s.inbox!!.token).isEqualTo("TOKR")
        assertThat(s.usedFallback).isTrue()
    }

    @Test fun lostTokenMeansNoSessionNotACrash() = runTest {
        val e = env(ScriptedProvider(ProviderId.MAILTM).apply { createScript += tm(clock = clock()) })
        e.store.save(InboxHandle(ProviderId.MAILTM, "r@tm.t", "TOKR", BASE + 600_000, true), true)
        e.vault.clear()
        e.session.restore()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.IDLE)
    }

    @Test fun historyIsTrimmedToFive() = runTest {
        val c = clock()
        var i = 0
        val n = ScriptedProvider(ProviderId.NENZ).apply { createScript += { InboxHandle(ProviderId.NENZ, "a${i++}@n.t", null, c.now() + 3_600_000, false) } }
        val e = env(n)
        e.session.restore()
        repeat(7) { e.session.createNew(); advanceUntilIdle(); advanceTimeBy(10) }
        assertThat(e.history.rows.value).hasSize(5)
    }

    @Test fun historyOffDeletesOldInboxAndStoresNothing() = runTest {
        val c = clock()
        var i = 0
        val n = ScriptedProvider(ProviderId.NENZ, supportsDelete = true).apply { createScript += { InboxHandle(ProviderId.NENZ, "a${i++}@n.t", null, c.now() + 3_600_000, false) } }
        val e = env(n)
        e.settings.setKeepHistory(false)
        e.session.restore()
        e.session.createNew(); advanceUntilIdle()
        e.session.createNew(); advanceUntilIdle()
        assertThat(e.history.rows.value).isEmpty()
        assertThat(n.deleted).containsExactly("a0@n.t")
        assertThat(e.session.state.value.inbox!!.address).isEqualTo("a1@n.t")
    }

    @Test fun reopenUnexpiredAddressFromHistory() = runTest {
        val c = clock()
        var i = 0
        val m = ScriptedProvider(ProviderId.MAILTM).apply { createScript += { InboxHandle(ProviderId.MAILTM, "b${i++}@tm.t", "T$i", c.now() + 3_600_000, true) } }
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += failing(ErrorKind.NETWORK) }, m)
        e.session.restore()
        e.session.createNew(); advanceUntilIdle(); advanceTimeBy(10)
        e.session.createNew(); advanceUntilIdle()
        assertThat(e.session.state.value.inbox!!.address).isEqualTo("b1@tm.t")
        assertThat(e.session.activate("b0@tm.t", "MAILTM")).isTrue()
        assertThat(e.session.state.value.inbox!!.address).isEqualTo("b0@tm.t")
        assertThat(e.session.state.value.inbox!!.token).isEqualTo("T1")
    }

    @Test fun cannotReopenExpiredOrUnknown() = runTest {
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += nenz(clock = clock()) })
        assertThat(e.session.activate("nobody@x.t", "NENZ")).isFalse()
        e.history.upsert(com.tachimail.app.data.db.AddressHistoryEntity(address = "dead@n.t", provider = "NENZ", createdAt = 1, expiresAt = BASE - 1, expiryAssumed = false, lastOpenedAt = 1))
        assertThat(e.session.activate("dead@n.t", "NENZ")).isFalse()
    }

    @Test fun unavailableClearsSecrets() = runTest {
        val c = clock()
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += failing(ErrorKind.NETWORK) },
            ScriptedProvider(ProviderId.MAILTM).apply { createScript += tm(clock = c) })
        e.session.restore(); e.session.createNew(); advanceUntilIdle()
        e.session.markUnavailable()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.UNAVAILABLE)
        assertThat(e.vault.get(TokenVault.keyFor("MAILTM", "m1@tm.t"))).isNull()
        assertThat(e.store.load()).isNull()
    }

    @Test fun clearAllWipesEverythingButSettings() = runTest {
        val c = clock()
        val e = env(ScriptedProvider(ProviderId.NENZ).apply { createScript += failing(ErrorKind.NETWORK) },
            ScriptedProvider(ProviderId.MAILTM).apply { createScript += tm(clock = c) })
        e.settings.setMaskCodes(true)
        e.session.restore(); e.session.createNew(); advanceUntilIdle()
        e.session.clearAll()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.IDLE)
        assertThat(e.history.rows.value).isEmpty()
        assertThat(e.kv.m).isEmpty()
        assertThat(e.store.load()).isNull()
        assertThat(e.settings.settings.first().maskCodes).isTrue()
    }

    @Test fun cancelCreateReturnsToPreviousState() = runTest {
        val n = ScriptedProvider(ProviderId.NENZ).apply { createScript += { throw kotlinx.coroutines.CancellationException("x") } }
        val e = env(n)
        e.session.restore()
        e.session.createNew(); advanceUntilIdle()
        assertThat(e.session.state.value.creating).isFalse()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.IDLE)
    }
}
