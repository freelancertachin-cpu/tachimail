package com.tachimail.app.data.provider

import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.doubleOrNull
import retrofit2.Response
import java.net.URLEncoder
import java.security.SecureRandom
import java.time.Instant
import java.time.OffsetDateTime

internal fun JsonElement?.obj(): JsonObject? = this as? JsonObject
internal fun JsonElement?.arr(): JsonArray? = this as? JsonArray

/** String content of a primitive (numbers included, e.g. numeric ids); null for null/objects/arrays. */
internal fun JsonElement?.str(): String? =
    (this as? JsonPrimitive)?.takeIf { it !is JsonNull }?.contentOrNull

internal fun JsonElement?.num(): Double? = (this as? JsonPrimitive)?.doubleOrNull

/** Maps an HTTP response to a body or a MailException (single place for the status taxonomy). */
internal fun <T> Response<T>.bodyOrThrow(): T {
    if (!isSuccessful) throw MailException(kindForStatus(code()), code(), "HTTP ${code()}")
    return body() ?: throw MailException(ErrorKind.MALFORMED, code(), "empty body")
}

internal fun kindForStatus(code: Int): ErrorKind = when {
    code == 429 -> ErrorKind.RATE_LIMITED
    code == 404 -> ErrorKind.NOT_FOUND
    code == 401 || code == 403 || code == 410 -> ErrorKind.GONE
    code >= 500 -> ErrorKind.PROVIDER_DOWN
    else -> ErrorKind.UNKNOWN
}

/** Equivalent of JavaScript encodeURIComponent for path segments (the website encodes the address this way). */
internal fun encodeComponent(s: String): String =
    URLEncoder.encode(s, "UTF-8").replace("+", "%20").replace("*", "%2A").replace("%7E", "~")

/** Parses "Name <addr>" like the website's parseFrom(). */
internal fun parseFrom(raw: String?): Pair<String, String> {
    val s = raw.orEmpty()
    val m = Regex("""^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$""").find(s)
    return if (m != null) m.groupValues[1].trim() to m.groupValues[2].trim() else "" to s.trim()
}

/** Date from number (ms; seconds if implausibly small) or ISO-8601 string. null if unparseable. */
internal fun parseTimestamp(e: JsonElement?): Long? {
    val p = e as? JsonPrimitive ?: return null
    if (p is JsonNull) return null
    p.doubleOrNull?.let { n -> if (p.isString.not() || p.content.trim().matches(Regex("""\d+(\.\d+)?"""))) return normalizeEpoch(n) }
    val s = p.contentOrNull?.trim().orEmpty()
    if (s.isEmpty()) return null
    return runCatching { Instant.parse(s).toEpochMilli() }.getOrNull()
        ?: runCatching { OffsetDateTime.parse(s).toInstant().toEpochMilli() }.getOrNull()
}

private fun normalizeEpoch(n: Double): Long = if (n < 1e11) (n * 1000).toLong() else n.toLong()

internal object ExpiryParser {
    /**
     * Mirrors the website's NenzMail logic: numeric `expiresAt` (> 1e12 ms, > 1e9 seconds) or a date
     * string; otherwise now + ttl seconds (default 3600). Second value = "assumed".
     */
    fun parse(expiresAt: JsonElement?, ttl: JsonElement?, now: Long): Pair<Long, Boolean> {
        val p = expiresAt as? JsonPrimitive
        if (p != null && p !is JsonNull) {
            val numeric = p.doubleOrNull
            if (numeric != null && (!p.isString || p.content.trim().matches(Regex("""\d+(\.\d+)?""")))) {
                val ms = when { numeric > 1e12 -> numeric.toLong(); numeric > 1e9 -> (numeric * 1000).toLong(); else -> null }
                if (ms != null) return ms to false
            } else {
                val s = p.contentOrNull?.trim().orEmpty()
                val ms = runCatching { Instant.parse(s).toEpochMilli() }.getOrNull()
                    ?: runCatching { OffsetDateTime.parse(s).toInstant().toEpochMilli() }.getOrNull()
                if (ms != null) return ms to false
            }
        }
        val t = ttl.num()?.takeIf { it > 0 } ?: 3600.0
        return now + (t * 1000).toLong() to true
    }
}

internal object RandomIds {
    private const val ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789" // same alphabet as the website
    private val rng = SecureRandom()
    fun next(n: Int): String = buildString(n) { repeat(n) { append(ALPHABET[rng.nextInt(ALPHABET.length)]) } }
}

/** Entity decoding for providers that return HTML-escaped plain fields (Guerrilla subjects). */
internal fun decodeEntities(s: String): String =
    Regex("""&(#x[0-9a-fA-F]+|#\d+|nbsp|amp|lt|gt|quot|apos);""").replace(s) { m ->
        val e = m.groupValues[1].lowercase()
        when {
            e.startsWith("#x") -> e.drop(2).toIntOrNull(16)?.takeIf { it in 1..0x10FFFF }?.let { String(Character.toChars(it)) } ?: m.value
            e.startsWith("#") -> e.drop(1).toIntOrNull()?.takeIf { it in 1..0x10FFFF }?.let { String(Character.toChars(it)) } ?: m.value
            else -> mapOf("nbsp" to " ", "amp" to "&", "lt" to "<", "gt" to ">", "quot" to "\"", "apos" to "'")[e] ?: m.value
        }
    }
