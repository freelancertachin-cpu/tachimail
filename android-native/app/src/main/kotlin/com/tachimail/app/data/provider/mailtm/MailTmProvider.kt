package com.tachimail.app.data.provider.mailtm

import com.tachimail.app.core.common.Clock
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ListResult
import com.tachimail.app.data.provider.MailException
import com.tachimail.app.data.provider.MailProvider
import com.tachimail.app.data.provider.MessageBody
import com.tachimail.app.data.provider.MessageSummary
import com.tachimail.app.data.provider.ProviderCapabilities
import com.tachimail.app.data.provider.ProviderId
import com.tachimail.app.data.provider.RandomIds
import com.tachimail.app.data.provider.arr
import com.tachimail.app.data.provider.bodyOrThrow
import com.tachimail.app.data.provider.obj
import com.tachimail.app.data.provider.parseTimestamp
import com.tachimail.app.data.provider.str
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.put
import retrofit2.Response
import retrofit2.http.Body
import retrofit2.http.GET
import retrofit2.http.Header
import retrofit2.http.POST
import retrofit2.http.Path
import retrofit2.http.Query

/** Per https://docs.mail.tm and the website: /domains, /accounts, /token, /messages, /messages/{id}. */
interface MailTmApi {
    @GET("domains") suspend fun domains(): Response<JsonElement>
    @POST("accounts") suspend fun createAccount(@Body body: JsonObject): Response<JsonElement>
    @POST("token") suspend fun token(@Body body: JsonObject): Response<JsonElement>
    @GET("messages") suspend fun messages(@Header("Authorization") auth: String, @Query("page") page: Int = 1): Response<JsonElement>
    @GET("messages/{id}") suspend fun message(@Header("Authorization") auth: String, @Path("id") id: String): Response<JsonElement>
}

class MailTmProvider(private val api: MailTmApi, private val clock: Clock) : MailProvider {
    override val id = ProviderId.MAILTM
    // mail.tm documents DELETE /accounts/{id}, but we do not keep the account id; the website does not delete either.
    override val capabilities = ProviderCapabilities(supportsDelete = false)

    override suspend fun createInbox(): InboxHandle {
        val d = api.domains().bodyOrThrow()
        val list = d.obj()?.get("hydra:member").arr() ?: d.arr()
        val domain = list?.firstNotNullOfOrNull { e ->
            e.obj()?.takeIf { (it["isActive"] as? JsonPrimitive)?.content == "true" }?.get("domain").str()
        } ?: throw MailException(ErrorKind.MALFORMED, message = "no active domain")

        var lastError: MailException? = null
        repeat(2) { // one retry in case the random address collides (HTTP 422)
            val address = RandomIds.next(10) + "@" + domain
            val password = RandomIds.next(16)
            val creds = buildJsonObject { put("address", address); put("password", password) }
            val acc = api.createAccount(creds)
            if (acc.code() == 422 || acc.code() == 409) {
                lastError = MailException(ErrorKind.UNKNOWN, acc.code(), "address rejected"); return@repeat
            }
            acc.bodyOrThrow()
            val token = api.token(creds).bodyOrThrow().obj()?.get("token").str()
                ?: throw MailException(ErrorKind.MALFORMED, message = "no token")
            // The password is intentionally discarded: only the Bearer token is kept (same as the website).
            return InboxHandle(ProviderId.MAILTM, address, token, clock.now() + 3_600_000L, expiryAssumed = true)
        }
        throw lastError ?: MailException(ErrorKind.UNKNOWN)
    }

    override suspend fun listMessages(inbox: InboxHandle): ListResult {
        val root = api.messages(bearer(inbox)).bodyOrThrow()
        val items = root.obj()?.get("hydra:member").arr() ?: root.arr() ?: emptyList()
        val msgs = items.mapNotNull { e ->
            val o = e.obj() ?: return@mapNotNull null
            val id = o["id"].str() ?: return@mapNotNull null
            val from = o["from"].obj()
            MessageSummary(
                id = id,
                fromAddress = from?.get("address").str().orEmpty(),
                fromName = from?.get("name").str().orEmpty(),
                subject = o["subject"].str().orEmpty(),
                receivedAtMs = parseTimestamp(o["createdAt"]),
            )
        }
        return ListResult(msgs)
    }

    override suspend fun fetchMessage(inbox: InboxHandle, messageId: String): MessageBody {
        val o = api.message(bearer(inbox), messageId).bodyOrThrow().obj()
            ?: throw MailException(ErrorKind.MALFORMED, message = "message: not an object")
        // `html` is an array of strings per the mail.tm docs.
        val html = o["html"].arr()?.mapNotNull { it.str() }?.joinToString("\n")?.takeIf { it.isNotBlank() } ?: o["html"].str()
        return MessageBody(html = html, text = o["text"].str())
    }

    private fun bearer(inbox: InboxHandle): String =
        "Bearer " + (inbox.token ?: throw MailException(ErrorKind.GONE, message = "no token"))
}
