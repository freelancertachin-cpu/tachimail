package com.tachimail.app.push

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.data.db.Keys
import com.tachimail.app.data.prefs.AppSettings
import com.tachimail.app.data.prefs.NotificationDetail
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ListResult
import com.tachimail.app.data.provider.MailException
import com.tachimail.app.data.provider.MessageSummary
import com.tachimail.app.data.provider.ProviderId
import kotlinx.coroutines.test.runTest
import okhttp3.OkHttpClient
import okhttp3.mockwebserver.MockResponse
import okhttp3.mockwebserver.MockWebServer
import org.junit.Test

private fun msg(id: String, from: String = "a@b.c", name: String = "Alice", subject: String = "Your code") = MessageSummary(id, from, name, subject, 1L)

class NotificationContentTest {
    @Test fun minimalIsAlwaysGeneric() {
        val c = NotificationContent.forNewMail(NotificationDetail.MINIMAL, listOf(msg("1", subject = "Secret 123456")))
        assertThat(c.kind).isEqualTo(NotificationContent.Kind.GENERIC)
        assertThat(c.sender).isEmpty(); assertThat(c.subject).isEmpty()
    }

    @Test fun senderLevelShowsOnlySender() {
        val c = NotificationContent.forNewMail(NotificationDetail.SENDER, listOf(msg("1")))
        assertThat(c.kind).isEqualTo(NotificationContent.Kind.SENDER); assertThat(c.sender).isEqualTo("Alice"); assertThat(c.subject).isEmpty()
    }

    @Test fun subjectLevelShowsSenderAndSubject() {
        val c = NotificationContent.forNewMail(NotificationDetail.SUBJECT, listOf(msg("1")))
        assertThat(c.kind).isEqualTo(NotificationContent.Kind.SENDER_SUBJECT); assertThat(c.subject).isEqualTo("Your code")
    }

    @Test fun severalMessagesCollapseToACountAtEveryLevel() {
        for (d in NotificationDetail.entries) {
            val c = NotificationContent.forNewMail(d, listOf(msg("1"), msg("2", name = "Bob")))
            assertThat(c.kind).isEqualTo(NotificationContent.Kind.COUNT); assertThat(c.count).isEqualTo(2); assertThat(c.sender).isEmpty()
        }
    }

    @Test fun missingFieldsFallBackToLessDetail() {
        assertThat(NotificationContent.forNewMail(NotificationDetail.SENDER, listOf(msg("1", from = "", name = ""))).kind).isEqualTo(NotificationContent.Kind.GENERIC)
        assertThat(NotificationContent.forNewMail(NotificationDetail.SUBJECT, listOf(msg("1", subject = ""))).kind).isEqualTo(NotificationContent.Kind.SENDER)
        assertThat(NotificationContent.forNewMail(NotificationDetail.SUBJECT, emptyList()).count).isEqualTo(0)
    }

    @Test fun textIsCleanedAndCapped() {
        val c = NotificationContent.forNewMail(NotificationDetail.SUBJECT, listOf(msg("1", name = "Eve\u202Egnp.exe\u0000", subject = "x".repeat(500))))
        assertThat(c.sender).doesNotContain("\u202E"); assertThat(c.sender).doesNotContain("\u0000")
        assertThat(c.subject.length).isAtMost(NotificationContent.MAX_FIELD)
        assertThat(c.subject).endsWith("…")
    }
}

class ScheduleDecisionTest {
    private val now = 1_000_000L
    private fun d(active: Boolean = true, exp: Long = now + 3_600_000, s: AppSettings) = ScheduleDecision.of(active, exp, now, s)

    @Test fun nothingScheduledWithoutAnActiveInbox() {
        assertThat(d(active = false, s = AppSettings(backgroundCheck = true, alertExpiry = true))).isEqualTo(ScheduleDecision(false, null))
    }

    @Test fun periodicCheckNeedsBothAlertsAndTheOptIn() {
        assertThat(d(s = AppSettings()).periodicCheck).isFalse() // default off
        assertThat(d(s = AppSettings(backgroundCheck = true)).periodicCheck).isTrue()
        assertThat(d(s = AppSettings(backgroundCheck = true, alertNewMail = false)).periodicCheck).isFalse()
    }

    @Test fun expiryWarningIsScheduledFiveMinutesBeforeExpiry() {
        val x = d(exp = now + 3_600_000, s = AppSettings(alertExpiry = true))
        assertThat(x.expiryAlertDelayMs).isEqualTo(3_600_000 - 300_000)
        assertThat(d(s = AppSettings(alertExpiry = false)).expiryAlertDelayMs).isNull()
    }

    @Test fun noWarningIsScheduledAfterTheWarningWindowStarted() {
        assertThat(d(exp = now + 200_000, s = AppSettings(alertExpiry = true)).expiryAlertDelayMs).isNull()
        assertThat(d(exp = now - 1, s = AppSettings(alertExpiry = true)).expiryAlertDelayMs).isNull()
    }
}

class PushWakeTest {
    @Test fun onlyTheExactWakeContractIsAccepted() {
        assertThat(PushWake.isWake(mapOf("type" to "wake", "v" to "1"))).isTrue()
        assertThat(PushWake.isWake(mapOf("type" to "wake", "v" to "1", "extra" to "ignored"))).isTrue()
        assertThat(PushWake.isWake(mapOf("type" to "wake"))).isFalse()
        assertThat(PushWake.isWake(mapOf("type" to "wake", "v" to "2"))).isFalse()
        assertThat(PushWake.isWake(mapOf("type" to "message", "v" to "1", "body" to "hello"))).isFalse()
        assertThat(PushWake.isWake(emptyMap())).isFalse()
    }
}

class PushBackendClientTest {
    @Test fun notConfiguredDoesNothing() = runTest {
        val c = PushBackendClient(OkHttpClient(), "")
        assertThat(c.configured).isFalse()
        assertThat(c.registerDevice("tok", "2.0", "en")).isFalse()
    }

    @Test fun registersOnlyTokenVersionAndLanguage() = runTest {
        val server = MockWebServer().apply { enqueue(MockResponse().setResponseCode(204)); start() }
        try {
            val c = PushBackendClient(OkHttpClient(), server.url("/").toString())
            assertThat(c.registerDevice("TOKEN123", "2.0.0", "bn")).isTrue()
            val r = server.takeRequest()
            assertThat(r.method).isEqualTo("POST"); assertThat(r.path).isEqualTo("/v1/devices")
            val body = r.body.readUtf8()
            assertThat(body).contains("\"token\":\"TOKEN123\""); assertThat(body).contains("\"platform\":\"android\"")
            assertThat(body).contains("\"language\":\"bn\"")
            assertThat(body).doesNotContain("address"); assertThat(body).doesNotContain("@")
        } finally { server.shutdown() }
    }

    @Test fun serverErrorsAndNetworkFailuresReturnFalseWithoutThrowing() = runTest {
        val server = MockWebServer().apply { enqueue(MockResponse().setResponseCode(500)); start() }
        val url = server.url("/").toString()
        assertThat(PushBackendClient(OkHttpClient(), url).registerDevice("t", "1", "en")).isFalse()
        server.shutdown()
        assertThat(PushBackendClient(OkHttpClient(), url).registerDevice("t", "1", "en")).isFalse()
    }
}

class BackgroundCheckerTest {
    private val inbox = InboxHandle(ProviderId.NENZ, "me@t.test", null, Long.MAX_VALUE, false)
    private class Mem : SeenStore {
        val m = HashMap<String, Set<String>>()
        override suspend fun get(inboxKey: String) = m[inboxKey]
        override suspend fun put(inboxKey: String, messageKeys: Set<String>) { m[inboxKey] = messageKeys }
    }
    private fun key(id: String) = Keys.messageKey(inbox.provider.name, inbox.address, id)
    private val inboxKey = Keys.inboxKey(inbox.provider.name, inbox.address)

    private class Rig(
        val seen: Mem = Mem(),
        var settings: AppSettings = AppSettings(backgroundCheck = true),
        var visible: Boolean = false,
        var active: InboxHandle? = null,
        var read: Set<String> = emptySet(),
        var listing: () -> ListResult = { ListResult(emptyList()) },
    ) { val notified = mutableListOf<List<String>>() }

    private fun rig(r: Rig) = BackgroundChecker(
        activeInbox = { r.active }, list = { r.listing() }, readKeys = { r.read }, seen = r.seen,
        settings = { r.settings }, appVisible = { r.visible }, notify = { _, m, _ -> r.notified += m.map { it.id } },
    )

    @Test fun disabledByDefaultAndWhenAlertsAreOff() = runTest {
        val r = Rig(settings = AppSettings(), active = inbox)
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.Disabled)
        r.settings = AppSettings(backgroundCheck = true, alertNewMail = false)
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.Disabled)
        assertThat(rig(r).check(true)).isEqualTo(BackgroundChecker.Outcome.Disabled) // even a wake-up respects "alert new mail"
    }

    @Test fun wakeUpDoesNotNeedThePeriodicOptIn() = runTest {
        val r = Rig(settings = AppSettings(backgroundCheck = false), active = inbox, listing = { ListResult(listOf(msg("1"))) })
        r.seen.put(inboxKey, emptySet())
        assertThat(rig(r).check(true)).isEqualTo(BackgroundChecker.Outcome.Notified(1))
    }

    @Test fun silentWhileAppIsVisibleAndWithoutSession() = runTest {
        val r = Rig(active = inbox, visible = true)
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.AppVisible)
        r.visible = false; r.active = null
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.NoSession)
    }

    @Test fun firstRunBaselinesSilently() = runTest {
        val r = Rig(active = inbox, listing = { ListResult(listOf(msg("1"), msg("2"))) })
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.Baselined(2))
        assertThat(r.notified).isEmpty()
        assertThat(r.seen.get(inboxKey)).containsExactly(key("1"), key("2"))
    }

    @Test fun onlyNewUnreadMessagesAreAnnouncedOnce() = runTest {
        var list = listOf(msg("1"))
        val r = Rig(active = inbox, listing = { ListResult(list) })
        r.seen.put(inboxKey, setOf(key("1")))
        list = listOf(msg("1"), msg("2"), msg("3")); r.read = setOf(key("3"))
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.Notified(1))
        assertThat(r.notified).containsExactly(listOf("2"))
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.NothingNew) // not announced twice
    }

    @Test fun mailSeenInTheAppIsNotAnnouncedLater() = runTest {
        val r = Rig(active = inbox, listing = { ListResult(listOf(msg("1"), msg("2"))) })
        r.seen.put(inboxKey, setOf(key("1"), key("2"))) // what ForegroundSeenRecorder stores
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.NothingNew)
    }

    @Test fun switchingInboxStartsANewBaseline() = runTest {
        val r = Rig(active = inbox, listing = { ListResult(listOf(msg("9"))) })
        r.seen.put("NENZ|someone-else", setOf("x"))
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.Baselined(1))
    }

    @Test fun transientErrorsRetryPermanentOnesGiveUp() = runTest {
        for (k in listOf(ErrorKind.OFFLINE, ErrorKind.NETWORK, ErrorKind.PROVIDER_DOWN, ErrorKind.RATE_LIMITED)) {
            val r = Rig(active = inbox, listing = { throw MailException(k) })
            assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.Retry(k))
        }
        for (k in listOf(ErrorKind.GONE, ErrorKind.NOT_FOUND, ErrorKind.MALFORMED)) {
            val r = Rig(active = inbox, listing = { throw MailException(k) })
            assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.GaveUp(k))
        }
    }

    @Test fun missingInboxListingIsNotAnAnnouncement() = runTest {
        val r = Rig(active = inbox, listing = { ListResult(emptyList(), inboxMissing = true) })
        assertThat(rig(r).check(false)).isEqualTo(BackgroundChecker.Outcome.NothingNew)
        assertThat(r.notified).isEmpty()
    }

    @Test fun seenSetStaysBounded() = runTest {
        val many = (1..BackgroundChecker.MAX_SEEN + 50).map { msg("m$it") }
        val r = Rig(active = inbox, listing = { ListResult(many) })
        r.seen.put(inboxKey, setOf("old"))
        rig(r).check(false)
        assertThat(r.seen.get(inboxKey)!!.size).isAtMost(BackgroundChecker.MAX_SEEN + 50)
    }
}
