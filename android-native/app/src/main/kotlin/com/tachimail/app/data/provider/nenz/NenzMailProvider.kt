package com.tachimail.app.data.provider.nenz

import com.tachimail.app.core.common.Clock
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.ExpiryParser
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ListResult
import com.tachimail.app.data.provider.MailException
import com.tachimail.app.data.provider.MailProvider
import com.tachimail.app.data.provider.MessageBody
import com.tachimail.app.data.provider.MessageSummary
import com.tachimail.app.data.provider.ProviderCapabilities
import com.tachimail.app.data.provider.ProviderId
import com.tachimail.app.data.provider.arr
import com.tachimail.app.data.provider.bodyOrThrow
import com.tachimail.app.data.provider.encodeComponent
import com.tachimail.app.data.provider.obj
import com.tachimail.app.data.provider.parseFrom
import com.tachimail.app.data.provider.parseTimestamp
import com.tachimail.app.data.provider.str
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonObject
import retrofit2.Response
import retrofit2.http.DELETE
import retrofit2.http.GET
import retrofit2.http.POST
import retrofit2.http.Path

/**
 * Endpoints and field names are taken from the TachiMail website source (verified there):
 *  POST /api/inbox/create, GET /api/inbox/{addr}/emails, GET /api/email/{id}, DELETE /api/inbox/{addr}.
 * NenzMail publishes no documentation we could find; behaviour beyond what the website reads is UNVERIFIED.
 */
interface NenzApi {
    @POST("api/inbox/create") suspend fun create(): Response<JsonElement>
    @GET("api/inbox/{addr}/emails") suspend fun emails(@Path("addr", encoded = true) addr: String): Response<JsonElement>
    @GET("api/email/{id}") suspend fun email(@Path("id", encoded = true) id: String): Response<JsonElement>
    @DELETE("api/inbox/{addr}") suspend fun delete(@Path("addr", encoded = true) addr: String): Response<Unit>
}

class NenzMailProvider(private val api: NenzApi, private val clock: Clock) : MailProvider {
    override val id = ProviderId.NENZ
    override val capabilities = ProviderCapabilities(supportsDelete = true)

    override suspend fun createInbox(): InboxHandle {
        val body = api.create().bodyOrThrow().obj() ?: throw MailException(ErrorKind.MALFORMED, message = "create: not an object")
        val address = body["email"].str() ?: body["address"].str() ?: body["inbox"].obj()?.get("email").str()
        if (address.isNullOrBlank()) throw MailException(ErrorKind.MALFORMED, message = "create: no address")
        val (exp, assumed) = ExpiryParser.parse(body["expiresAt"], body["ttl"], clock.now())
        return InboxHandle(ProviderId.NENZ, address, token = null, expiresAtMs = exp, expiryAssumed = assumed)
    }

    override suspend fun listMessages(inbox: InboxHandle): ListResult {
        val resp = api.emails(encodeComponent(inbox.address))
        // The website treats 404 as "no mail yet". We keep that, but report it so the session can reason about it.
        if (resp.code() == 404) return ListResult(emptyList(), inboxMissing = true)
        val root = resp.bodyOrThrow()
        val items = root.arr() ?: root.obj()?.let { it["emails"].arr() ?: it["messages"].arr() } ?: emptyList()
        val msgs = items.mapNotNull { e ->
            val o = e.obj() ?: return@mapNotNull null
            val id = o["id"].str() ?: return@mapNotNull null
            val (name, addr) = parseFrom(o["from"].str())
            MessageSummary(id, addr, name, o["subject"].str().orEmpty(), parseTimestamp(o["date"]))
        }
        return ListResult(msgs)
    }

    override suspend fun fetchMessage(inbox: InboxHandle, messageId: String): MessageBody {
        val o: JsonObject = api.email(encodeComponent(messageId)).bodyOrThrow().obj()
            ?: throw MailException(ErrorKind.MALFORMED, message = "message: not an object")
        return MessageBody(html = o["html"].str(), text = o["text"].str())
    }

    override suspend fun deleteInbox(inbox: InboxHandle) {
        api.delete(encodeComponent(inbox.address))
    }
}
