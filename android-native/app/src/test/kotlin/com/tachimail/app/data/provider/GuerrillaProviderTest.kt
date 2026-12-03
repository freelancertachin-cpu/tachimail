package com.tachimail.app.data.provider

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.data.provider.guerrilla.GuerrillaApi
import com.tachimail.app.data.provider.guerrilla.GuerrillaProvider
import kotlinx.coroutines.test.runTest
import okhttp3.mockwebserver.MockWebServer
import org.junit.After
import org.junit.Before
import org.junit.Test

/** Function names/fields per https://www.guerrillamail.com/GuerrillaMailAPI.html; sid_token per the website. */
class GuerrillaProviderTest {
    private lateinit var server: MockWebServer
    private val clock = FixedClock()
    private lateinit var p: GuerrillaProvider
    private val inbox = InboxHandle(ProviderId.GUERRILLA, "g@guerrillamail.test", "SID1", 0, false)

    @Before fun setUp() { server = MockWebServer().apply { start() }; p = GuerrillaProvider(server.api<GuerrillaApi>(), clock) }
    @After fun tearDown() { server.shutdown() }

    @Test fun createSendsRequiredParamsAndReadsAddressAndSid() = runTest {
        server.enqueue(json("""{"email_addr":"g@guerrillamail.test","email_timestamp":1,"sid_token":"SID1"}"""))
        val h = p.createInbox()
        assertThat(h.address).isEqualTo("g@guerrillamail.test")
        assertThat(h.token).isEqualTo("SID1")
        assertThat(h.expiresAtMs).isEqualTo(clock.t + 3_600_000)
        val url = server.takeRequest().requestUrl!!
        assertThat(url.encodedPath).isEqualTo("/ajax.php")
        assertThat(url.queryParameter("f")).isEqualTo("get_email_address")
        assertThat(url.queryParameter("lang")).isEqualTo("en")
        assertThat(url.queryParameter("ip")).isNotEmpty()
        assertThat(url.queryParameter("agent")).isNotEmpty()
        assertThat(url.queryParameter("sid_token")).isNull()
    }

    @Test fun createWithoutAddressIsMalformed() = runTest {
        server.enqueue(json("""{"sid_token":"x"}"""))
        expectKind(ErrorKind.MALFORMED) { p.createInbox() }
    }

    @Test fun listParsesAndDecodesSubjectAndSendsSid() = runTest {
        server.enqueue(json("""{"list":[{"mail_id":"42","mail_from":"Bob <bob@x.test>","mail_subject":"Tom &amp; Jerry &#39;code&#39;","mail_timestamp":"1700000000","mail_excerpt":"e"}],"count":"1"}"""))
        val r = p.listMessages(inbox)
        val m = r.messages.single()
        assertThat(m.id).isEqualTo("42")
        assertThat(m.subject).isEqualTo("Tom & Jerry 'code'")
        assertThat(m.fromName).isEqualTo("Bob")
        assertThat(m.receivedAtMs).isEqualTo(1700000000_000L)
        val url = server.takeRequest().requestUrl!!
        assertThat(url.queryParameter("f")).isEqualTo("check_email")
        assertThat(url.queryParameter("seq")).isEqualTo("0")
        assertThat(url.queryParameter("sid_token")).isEqualTo("SID1")
    }

    @Test fun listWithoutListKeyIsEmpty() = runTest {
        server.enqueue(json("""{"count":"0"}"""))
        assertThat(p.listMessages(inbox).messages).isEmpty()
    }

    @Test fun fetchReadsMailBody() = runTest {
        server.enqueue(json("""{"mail_id":"42","mail_body":"<b>hi</b>"}"""))
        assertThat(p.fetchMessage(inbox, "42").html).isEqualTo("<b>hi</b>")
        val url = server.takeRequest().requestUrl!!
        assertThat(url.queryParameter("f")).isEqualTo("fetch_email")
        assertThat(url.queryParameter("email_id")).isEqualTo("42")
    }

    @Test fun serverErrorIsProviderDown() = runTest {
        server.enqueue(status(502))
        expectKind(ErrorKind.PROVIDER_DOWN) { p.listMessages(inbox) }
    }
}
