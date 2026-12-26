package com.tachimail.app.data.provider

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.data.provider.nenz.NenzApi
import com.tachimail.app.data.provider.nenz.NenzMailProvider
import kotlinx.coroutines.test.runTest
import okhttp3.mockwebserver.MockWebServer
import org.junit.After
import org.junit.Before
import org.junit.Test

/**
 * NOTE: NenzMail publishes no documentation we could find. These fixtures are derived from what the
 * TachiMail WEBSITE code reads (field names and endpoints), NOT captured from the real service.
 * They prove the parser matches the website's contract; they do not prove the live service still behaves that way.
 */
class NenzMailProviderTest {
    private lateinit var server: MockWebServer
    private val clock = FixedClock()
    private lateinit var p: NenzMailProvider
    private val inbox = InboxHandle(ProviderId.NENZ, "a@b.c", null, 0, false)

    @Before fun setUp() { server = MockWebServer().apply { start() }; p = NenzMailProvider(server.api<NenzApi>(), clock) }
    @After fun tearDown() { server.shutdown() }

    @Test fun createUsesPostWithNoBodyAndReadsEmailAndMillisExpiry() = runTest {
        server.enqueue(json("""{"email":"x1@nenz.test","expiresAt":1700000900000}"""))
        val h = p.createInbox()
        assertThat(h.address).isEqualTo("x1@nenz.test")
        assertThat(h.expiresAtMs).isEqualTo(1700000900000L)
        assertThat(h.expiryAssumed).isFalse()
        assertThat(h.token).isNull()
        val r = server.takeRequest()
        assertThat(r.method).isEqualTo("POST")
        assertThat(r.path).isEqualTo("/api/inbox/create")
    }

    @Test fun createAcceptsAddressAndNestedInboxEmailVariants() = runTest {
        server.enqueue(json("""{"address":"y@nenz.test","ttl":600}"""))
        server.enqueue(json("""{"inbox":{"email":"z@nenz.test"}}"""))
        val a = p.createInbox(); val b = p.createInbox()
        assertThat(a.address).isEqualTo("y@nenz.test")
        assertThat(a.expiresAtMs).isEqualTo(clock.t + 600_000)
        assertThat(a.expiryAssumed).isTrue()
        assertThat(b.address).isEqualTo("z@nenz.test")
        assertThat(b.expiresAtMs).isEqualTo(clock.t + 3_600_000) // default when neither expiresAt nor ttl
    }

    @Test fun createAcceptsSecondsAndIsoExpiry() = runTest {
        server.enqueue(json("""{"email":"s@n.t","expiresAt":1700003600}"""))
        server.enqueue(json("""{"email":"i@n.t","expiresAt":"2023-11-14T23:13:20Z"}"""))
        assertThat(p.createInbox().expiresAtMs).isEqualTo(1700003600_000L)
        assertThat(p.createInbox().expiresAtMs).isEqualTo(1700003600_000L)
    }

    @Test fun createWithoutAddressIsMalformed() = runTest {
        server.enqueue(json("""{"nothing":1}"""))
        expectKind(ErrorKind.MALFORMED) { p.createInbox() }
    }

    @Test fun createNonJsonIsMalformedLikeError() = runTest {
        server.enqueue(json("<html>oops</html>"))
        val e = runCatching { p.createInbox() }.exceptionOrNull()
        assertThat(e).isNotNull() // serialization failure surfaces; the chain maps it to MALFORMED
        assertThat(mapUnexpected(e!!)).isEqualTo(ErrorKind.MALFORMED)
    }

    @Test fun httpErrorsMapToTaxonomy() = runTest {
        server.enqueue(status(429)); server.enqueue(status(503)); server.enqueue(status(401))
        expectKind(ErrorKind.RATE_LIMITED) { p.createInbox() }
        expectKind(ErrorKind.PROVIDER_DOWN) { p.createInbox() }
        expectKind(ErrorKind.GONE) { p.createInbox() }
    }

    @Test fun listAcceptsArrayAndParsesFields() = runTest {
        server.enqueue(json("""[{"id":7,"from":"GitHub <noreply@github.com>","date":1700000100000,"subject":"Your code"},
            {"id":"b","from":"plain@x.y","date":"2023-11-14T22:13:20Z","subject":"Hi"},
            {"id":"c","from":"u@v.w","date":"garbage","subject":"No date"}]"""))
        val r = p.listMessages(inbox)
        assertThat(r.inboxMissing).isFalse()
        assertThat(r.messages.map { it.id }).containsExactly("7", "b", "c").inOrder()
        assertThat(r.messages[0].fromName).isEqualTo("GitHub")
        assertThat(r.messages[0].fromAddress).isEqualTo("noreply@github.com")
        assertThat(r.messages[0].receivedAtMs).isEqualTo(1700000100000L)
        assertThat(r.messages[1].receivedAtMs).isEqualTo(1700000000000L)
        assertThat(r.messages[2].receivedAtMs).isNull()
        assertThat(server.takeRequest().path).isEqualTo("/api/inbox/a%40b.c/emails")
    }

    @Test fun listAcceptsEmailsAndMessagesWrappers() = runTest {
        server.enqueue(json("""{"emails":[{"id":"1","from":"a@b.c","subject":"s"}]}"""))
        server.enqueue(json("""{"messages":[{"id":"2","from":"a@b.c","subject":"s"}]}"""))
        assertThat(p.listMessages(inbox).messages.single().id).isEqualTo("1")
        assertThat(p.listMessages(inbox).messages.single().id).isEqualTo("2")
    }

    @Test fun list404IsEmptyButFlagged() = runTest {
        server.enqueue(status(404))
        val r = p.listMessages(inbox)
        assertThat(r.messages).isEmpty()
        assertThat(r.inboxMissing).isTrue()
    }

    @Test fun list500IsProviderDown() = runTest {
        server.enqueue(status(500))
        expectKind(ErrorKind.PROVIDER_DOWN) { p.listMessages(inbox) }
    }

    @Test fun fetchReadsHtmlAndText() = runTest {
        server.enqueue(json("""{"html":"<p>Hi</p>","text":"Hi"}"""))
        val b = p.fetchMessage(inbox, "7")
        assertThat(b.html).isEqualTo("<p>Hi</p>")
        assertThat(b.text).isEqualTo("Hi")
        assertThat(server.takeRequest().path).isEqualTo("/api/email/7")
    }

    @Test fun deleteUsesDeleteVerb() = runTest {
        server.enqueue(status(200))
        p.deleteInbox(inbox)
        val r = server.takeRequest()
        assertThat(r.method).isEqualTo("DELETE")
        assertThat(r.path).isEqualTo("/api/inbox/a%40b.c")
    }
}
