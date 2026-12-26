package com.tachimail.app.data.provider.guerrilla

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
import com.tachimail.app.data.provider.arr
import com.tachimail.app.data.provider.bodyOrThrow
import com.tachimail.app.data.provider.decodeEntities
import com.tachimail.app.data.provider.obj
import com.tachimail.app.data.provider.parseFrom
import com.tachimail.app.data.provider.str
import kotlinx.serialization.json.JsonElement
import retrofit2.Response
import retrofit2.http.GET
import retrofit2.http.QueryMap

/**
 * https://www.guerrillamail.com/GuerrillaMailAPI.html documents f=get_email_address / check_email / fetch_email
 * and the required `ip` and `agent` parameters. `sid_token` is used by the TachiMail website but is NOT in that
 * document, so session continuity through it is website-verified only.
 */
interface GuerrillaApi {
    @GET("ajax.php") suspend fun call(@QueryMap(encoded = false) q: Map<String, String>): Response<JsonElement>
}

class GuerrillaProvider(private val api: GuerrillaApi, private val clock: Clock) : MailProvider {
    override val id = ProviderId.GUERRILLA
    override val capabilities = ProviderCapabilities(supportsDelete = false)

    private fun params(f: String, inbox: InboxHandle?, vararg extra: Pair<String, String>): Map<String, String> =
        buildMap {
            put("f", f)
            // The website sends ip=127.0.0.1; the doc asks for the end user's IP. Kept as the website does (UNVERIFIED if it matters).
            put("ip", "127.0.0.1")
            put("agent", "tachimail-android")
            inbox?.token?.let { put("sid_token", it) }
            putAll(extra)
        }

    override suspend fun createInbox(): InboxHandle {
        val o = api.call(params("get_email_address", null, "lang" to "en")).bodyOrThrow().obj()
            ?: throw MailException(ErrorKind.MALFORMED, message = "not an object")
        val addr = o["email_addr"].str()
        if (addr.isNullOrBlank()) throw MailException(ErrorKind.MALFORMED, message = "no email_addr")
        // The Guerrilla document states addresses expire after 60 minutes.
        return InboxHandle(ProviderId.GUERRILLA, addr, o["sid_token"].str(), clock.now() + 3_600_000L, expiryAssumed = false)
    }

    override suspend fun listMessages(inbox: InboxHandle): ListResult {
        val o = api.call(params("check_email", inbox, "seq" to "0")).bodyOrThrow().obj()
            ?: throw MailException(ErrorKind.MALFORMED, message = "not an object")
        val msgs = (o["list"].arr() ?: emptyList()).mapNotNull { e ->
            val m = e.obj() ?: return@mapNotNull null
            val id = m["mail_id"].str() ?: return@mapNotNull null
            val (name, addr) = parseFrom(m["mail_from"].str())
            val ts = m["mail_timestamp"].str()?.toLongOrNull()?.let { it * 1000 }
            MessageSummary(id, addr, name, decodeEntities(m["mail_subject"].str().orEmpty()), ts)
        }
        return ListResult(msgs)
    }

    override suspend fun fetchMessage(inbox: InboxHandle, messageId: String): MessageBody {
        val o = api.call(params("fetch_email", inbox, "email_id" to messageId)).bodyOrThrow().obj()
            ?: throw MailException(ErrorKind.MALFORMED, message = "not an object")
        return MessageBody(html = o["mail_body"].str(), text = null)
    }
}
