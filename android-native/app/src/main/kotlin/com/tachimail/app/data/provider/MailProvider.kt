package com.tachimail.app.data.provider

enum class ProviderId(val displayName: String) {
    NENZ("NenzMail"), MAILTM("mail.tm"), GUERRILLA("GuerrillaMail");

    companion object {
        fun fromName(n: String?): ProviderId? = entries.firstOrNull { it.name == n }
    }
}

enum class ErrorKind { OFFLINE, RATE_LIMITED, PROVIDER_DOWN, NOT_FOUND, GONE, MALFORMED, NETWORK, UNKNOWN }

/** Single exception type crossing the provider boundary. Never contains addresses, tokens or mail text. */
class MailException(
    val kind: ErrorKind,
    val httpCode: Int? = null,
    message: String? = null,
    cause: Throwable? = null,
) : Exception(message ?: kind.name, cause)

/**
 * A live inbox, bound to the provider that created it.
 * [token] is a secret (mail.tm Bearer token / Guerrilla sid_token); NenzMail has none.
 * [expiryAssumed] is true when the provider gave no expiry and we used a default.
 */
data class InboxHandle(
    val provider: ProviderId,
    val address: String,
    val token: String?,
    val expiresAtMs: Long,
    val expiryAssumed: Boolean,
)

data class MessageSummary(
    val id: String,
    val fromAddress: String,
    val fromName: String,
    val subject: String,
    /** null when the provider's timestamp could not be parsed; the repository then uses first-seen time. */
    val receivedAtMs: Long?,
)

data class MessageBody(val html: String?, val text: String?)

data class ListResult(
    val messages: List<MessageSummary>,
    /** True when the provider answered 404 for the inbox listing (NenzMail: website treats this as "empty"). */
    val inboxMissing: Boolean = false,
)

data class ProviderCapabilities(val supportsDelete: Boolean)

interface MailProvider {
    val id: ProviderId
    val capabilities: ProviderCapabilities

    @Throws(MailException::class) suspend fun createInbox(): InboxHandle
    @Throws(MailException::class) suspend fun listMessages(inbox: InboxHandle): ListResult
    @Throws(MailException::class) suspend fun fetchMessage(inbox: InboxHandle, messageId: String): MessageBody

    /** Best effort. Providers without a documented/used delete call do nothing. */
    suspend fun deleteInbox(inbox: InboxHandle) {}
}
