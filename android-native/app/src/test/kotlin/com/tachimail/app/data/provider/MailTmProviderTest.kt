package com.tachimail.app.data.provider

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.data.provider.mailtm.MailTmApi
import com.tachimail.app.data.provider.mailtm.MailTmProvider
import kotlinx.coroutines.test.runTest
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import okhttp3.mockwebserver.MockWebServer
import org.junit.After
import org.junit.Before
import org.junit.Test

/** Field names follow https://docs.mail.tm (domains/accounts/token/messages) and the website's usage. */
class MailTmProviderTest {
    private lateinit var server: MockWebServer
    private val clock = FixedClock()
    private lateinit var p: MailTmProvider

    @Before fun setUp() { server = MockWebServer().apply { start() }; p = MailTmProvider(server.api<MailTmApi>(), clock) }
    @After fun tearDown() { server.shutdown() }

    private fun enqueueCreateFlow() {
        server.enqueue(json("""{"hydra:member":[{"id":"d0","domain":"off.test","isActive":false},{"id":"d1","domain":"on.test","isActive":true}],"hydra:totalItems":2}"""))
        server.enqueue(json("""{"id":"acc1","address":"x"}""", 201))
        server.enqueue(json("""{"id":"acc1","token":"TOKEN123"}"""))
    }

    @Test fun createFlowPicksActiveDomainAndKeepsOnlyToken() = runTest {
        enqueueCreateFlow()
        val h = p.createInbox()
        assertThat(h.provider).isEqualTo(ProviderId.MAILTM)
        assertThat(h.address).endsWith("@on.test")
        assertThat(h.address.substringBefore('@')).hasLength(10)
        assertThat(h.token).isEqualTo("TOKEN123")
        assertThat(h.expiresAtMs).isEqualTo(clock.t + 3_600_000)
        assertThat(h.expiryAssumed).isTrue() // mail.tm documents no account lifetime

        assertThat(server.takeRequest().path).isEqualTo("/domains")
        val acc = server.takeRequest()
        assertThat(acc.method).isEqualTo("POST"); assertThat(acc.path).isEqualTo("/accounts")
        val body = Json.parseToJsonElement(acc.body.readUtf8()).jsonObject
        assertThat(body["address"]!!.jsonPrimitive.content).isEqualTo(h.address)
        assertThat(body["password"]!!.jsonPrimitive.content).hasLength(16)
        val tok = server.takeRequest()
        assertThat(tok.path).isEqualTo("/token")
    }

    @Test fun domainsAsPlainArrayAlsoWork() = runTest {
        server.enqueue(json("""[{"domain":"arr.test","isActive":true}]"""))
        server.enqueue(json("""{"id":"a"}""", 201)); server.enqueue(json("""{"token":"T"}"""))
        assertThat(p.createInbox().address).endsWith("@arr.test")
    }

    @Test fun noActiveDomainIsMalformed() = runTest {
        server.enqueue(json("""{"hydra:member":[{"domain":"off.test","isActive":false}]}"""))
        expectKind(ErrorKind.MALFORMED) { p.createInbox() }
    }

    @Test fun missingTokenIsMalformed() = runTest {
        server.enqueue(json("""{"hydra:member":[{"domain":"on.test","isActive":true}]}"""))
        server.enqueue(json("""{}""", 201)); server.enqueue(json("""{"id":"x"}"""))
        expectKind(ErrorKind.MALFORMED) { p.createInbox() }
    }

    @Test fun addressCollisionIsRetriedOnce() = runTest {
        server.enqueue(json("""{"hydra:member":[{"domain":"on.test","isActive":true}]}"""))
        server.enqueue(status(422))
        server.enqueue(json("""{"id":"a"}""", 201)); server.enqueue(json("""{"token":"T2"}"""))
        assertThat(p.createInbox().token).isEqualTo("T2")
    }

    @Test fun rateLimitOnCreateAccount() = runTest {
        server.enqueue(json("""{"hydra:member":[{"domain":"on.test","isActive":true}]}"""))
        server.enqueue(status(429))
        expectKind(ErrorKind.RATE_LIMITED) { p.createInbox() }
    }

    private val inbox = InboxHandle(ProviderId.MAILTM, "a@on.test", "TOK", 0, true)

    @Test fun listSendsBearerAndParsesHydraMembers() = runTest {
        server.enqueue(json("""{"hydra:member":[
          {"id":"m1","from":{"name":"Bob","address":"bob@x.test"},"subject":"Hello","createdAt":"2023-11-14T22:13:20+00:00","intro":"..."},
          {"id":"m2","from":{"address":"only@x.test"},"subject":"S2","createdAt":"2023-11-14T22:14:20Z"}]}"""))
        val r = p.listMessages(inbox)
        assertThat(r.messages).hasSize(2)
        assertThat(r.messages[0].fromName).isEqualTo("Bob")
        assertThat(r.messages[0].receivedAtMs).isEqualTo(1700000000000L)
        assertThat(r.messages[1].fromName).isEmpty()
        val req = server.takeRequest()
        assertThat(req.getHeader("Authorization")).isEqualTo("Bearer TOK")
        assertThat(req.path).isEqualTo("/messages?page=1")
    }

    @Test fun listUnauthorizedMeansGone() = runTest {
        server.enqueue(status(401))
        expectKind(ErrorKind.GONE) { p.listMessages(inbox) }
    }

    @Test fun fetchJoinsHtmlArray() = runTest {
        server.enqueue(json("""{"id":"m1","html":["<p>A</p>","<p>B</p>"],"text":"A B"}"""))
        val b = p.fetchMessage(inbox, "m1")
        assertThat(b.html).isEqualTo("<p>A</p>\n<p>B</p>")
        assertThat(b.text).isEqualTo("A B")
        assertThat(server.takeRequest().path).isEqualTo("/messages/m1")
    }

    @Test fun fetchWithEmptyHtmlArrayGivesNullHtml() = runTest {
        server.enqueue(json("""{"id":"m1","html":[],"text":"only text"}"""))
        assertThat(p.fetchMessage(inbox, "m1").html).isNull()
    }

    @Test fun missingTokenIsGone() = runTest {
        expectKind(ErrorKind.GONE) { p.listMessages(inbox.copy(token = null)) }
    }
}
