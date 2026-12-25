package com.tachimail.app.data.repo

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.core.common.Clock
import com.tachimail.app.core.security.TokenVault
import com.tachimail.app.data.db.Keys
import com.tachimail.app.data.db.ReadStateEntity
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ProviderId
import com.tachimail.app.data.repo.SessionRepository.ActivateResult
import com.tachimail.app.domain.session.Phase
import kotlinx.coroutines.ExperimentalCoroutinesApi
import kotlinx.coroutines.test.TestScope
import kotlinx.coroutines.test.advanceTimeBy
import kotlinx.coroutines.test.currentTime
import kotlinx.coroutines.test.runCurrent
import kotlinx.coroutines.test.runTest
import org.junit.Test

private const val T0 = 1_700_000_000_000L

/** Email Manager behaviour at the repository level: two providers, fallback-created inboxes, switching, forgetting. */
@OptIn(ExperimentalCoroutinesApi::class)
class ManagerSessionTest {
    private fun TestScope.clock() = Clock { T0 + testScheduler.currentTime }

    /** NENZ succeeds once (n0), then is down so the next inbox comes from mail.tm (a fallback-created inbox). */
    private fun TestScope.twoProviders(c: Clock): Env {
        val nenz = ProviderId.NENZ
        val n = ScriptedProvider(nenz).apply {
            createScript += { InboxHandle(nenz, "n0@nenz.t", null, c.now() + 3_600_000, false) }
            createScript += failing(ErrorKind.PROVIDER_DOWN)
        }
        val m = ScriptedProvider(ProviderId.MAILTM).apply {
            createScript += { InboxHandle(ProviderId.MAILTM, "m0@tm.t", "TOK-m0", c.now() + 3_600_000, true) }
        }
        return Env(backgroundScope, c, listOf(n, m))
    }

    @Test fun switchBetweenProvidersKeepsBothReopenable() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore(); e.session.createNew(); runCurrent(); advanceTimeBy(10)
        e.session.createNew(); runCurrent()
        assertThat(e.session.state.value.inbox!!.address).isEqualTo("m0@tm.t")
        assertThat(e.session.state.value.usedFallback).isTrue()

        assertThat(e.session.activateDetailed("n0@nenz.t", "NENZ")).isEqualTo(ActivateResult.OK)
        assertThat(e.session.state.value.inbox!!.address).isEqualTo("n0@nenz.t")
        assertThat(e.session.state.value.usedFallback).isFalse()
        // and back again: the fallback inbox kept its token
        assertThat(e.session.activateDetailed("m0@tm.t", "MAILTM")).isEqualTo(ActivateResult.OK)
        assertThat(e.session.state.value.inbox!!.token).isEqualTo("TOK-m0")
        assertThat(e.session.state.value.phase).isEqualTo(Phase.ACTIVE)
    }

    @Test fun expiredAddressIsReportedNotSwitched() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore(); e.session.createNew(); runCurrent()
        e.history.upsert(com.tachimail.app.data.db.AddressHistoryEntity(address = "old@nenz.t", provider = "NENZ", createdAt = 1, expiresAt = T0 - 1, expiryAssumed = false, lastOpenedAt = 1))
        assertThat(e.session.activateDetailed("old@nenz.t", "NENZ")).isEqualTo(ActivateResult.EXPIRED)
        assertThat(e.session.state.value.inbox!!.address).isEqualTo("n0@nenz.t")
    }

    @Test fun missingTokenIsReportedAndCurrentInboxStaysActive() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore(); e.session.createNew(); runCurrent(); advanceTimeBy(10)
        e.session.createNew(); runCurrent()
        e.session.activate("n0@nenz.t", "NENZ")
        e.vault.remove(TokenVault.keyFor("MAILTM", "m0@tm.t"))
        assertThat(e.session.activateDetailed("m0@tm.t", "MAILTM")).isEqualTo(ActivateResult.TOKEN_MISSING)
        assertThat(e.session.state.value.inbox!!.address).isEqualTo("n0@nenz.t")
    }

    @Test fun unknownAddressOrProviderIsNotFound() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore()
        assertThat(e.session.activateDetailed("x@y.z", "NENZ")).isEqualTo(ActivateResult.NOT_FOUND)
        assertThat(e.session.activateDetailed("x@y.z", "NOPE")).isEqualTo(ActivateResult.NOT_FOUND)
    }

    @Test fun forgetRefusesTheActiveInbox() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore(); e.session.createNew(); runCurrent()
        assertThat(e.session.forgetAddress("n0@nenz.t", "NENZ")).isFalse()
        assertThat(e.history.rows.value).hasSize(1)
    }

    @Test fun forgetRemovesRowTokenAndReadStateOfAnInactiveInbox() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore(); e.session.createNew(); runCurrent(); advanceTimeBy(10)
        e.session.createNew(); runCurrent() // active: m0, remembered: n0 + m0
        val key = Keys.inboxKey("NENZ", "n0@nenz.t")
        e.read.mark(ReadStateEntity("mk1", key, 1))
        assertThat(e.session.forgetAddress("n0@nenz.t", "NENZ")).isTrue()
        assertThat(e.history.rows.value.map { it.address }).containsExactly("m0@tm.t")
        assertThat(e.read.rows.value).isEmpty()
        assertThat(e.session.state.value.inbox!!.address).isEqualTo("m0@tm.t")
        assertThat(e.session.forgetAddress("n0@nenz.t", "NENZ")).isFalse() // already gone
    }

    @Test fun forgetDropsTheStoredTokenOfAMailTmEntry() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore(); e.session.createNew(); runCurrent(); advanceTimeBy(10)
        e.session.createNew(); runCurrent()
        e.session.activate("n0@nenz.t", "NENZ")
        assertThat(e.vault.get(TokenVault.keyFor("MAILTM", "m0@tm.t"))).isEqualTo("TOK-m0")
        assertThat(e.session.forgetAddress("m0@tm.t", "MAILTM")).isTrue()
        assertThat(e.vault.get(TokenVault.keyFor("MAILTM", "m0@tm.t"))).isNull()
    }

    @Test fun clearHistoryKeepsTheActiveInboxWorking() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore(); e.session.createNew(); runCurrent(); advanceTimeBy(10)
        e.session.createNew(); runCurrent()
        e.session.clearHistory()
        assertThat(e.history.rows.value).isEmpty()
        assertThat(e.session.state.value.phase).isEqualTo(Phase.ACTIVE)
        assertThat(e.vault.get(TokenVault.keyFor("MAILTM", "m0@tm.t"))).isEqualTo("TOK-m0")
    }

    @Test fun switchedSessionSurvivesProcessRestart() = runTest {
        val c = clock(); val e = twoProviders(c)
        e.session.restore(); e.session.createNew(); runCurrent(); advanceTimeBy(10)
        e.session.createNew(); runCurrent()
        e.session.activate("n0@nenz.t", "NENZ")
        val restarted = SessionRepository(e.chain, e.store, e.vault, e.history, e.read, e.settings, c, backgroundScope)
        restarted.restore()
        assertThat(restarted.state.value.inbox!!.address).isEqualTo("n0@nenz.t")
    }
}
