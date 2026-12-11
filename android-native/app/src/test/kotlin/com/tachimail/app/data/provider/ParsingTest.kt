package com.tachimail.app.data.provider

import com.google.common.truth.Truth.assertThat
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonPrimitive
import org.junit.Test

class ParsingTest {
    @Test fun encodeComponentMatchesEncodeURIComponentForAddresses() {
        assertThat(encodeComponent("a@b.c")).isEqualTo("a%40b.c")
        assertThat(encodeComponent("a+b@x.y")).isEqualTo("a%2Bb%40x.y")
        assertThat(encodeComponent("a b")).isEqualTo("a%20b")
    }

    @Test fun parseFromHandlesNameAndBareAddress() {
        assertThat(parseFrom("Bob <bob@x.y>")).isEqualTo("Bob" to "bob@x.y")
        assertThat(parseFrom("\"Bob B\" <bob@x.y>")).isEqualTo("Bob B" to "bob@x.y")
        assertThat(parseFrom("bob@x.y")).isEqualTo("" to "bob@x.y")
        assertThat(parseFrom(null)).isEqualTo("" to "")
    }

    @Test fun parseTimestampVariants() {
        assertThat(parseTimestamp(JsonPrimitive(1700000000000L))).isEqualTo(1700000000000L)
        assertThat(parseTimestamp(JsonPrimitive(1700000000))).isEqualTo(1700000000000L) // seconds
        assertThat(parseTimestamp(JsonPrimitive("1700000000"))).isEqualTo(1700000000000L)
        assertThat(parseTimestamp(JsonPrimitive("2023-11-14T22:13:20Z"))).isEqualTo(1700000000000L)
        assertThat(parseTimestamp(JsonPrimitive("2023-11-14T22:13:20+00:00"))).isEqualTo(1700000000000L)
        assertThat(parseTimestamp(JsonPrimitive("nonsense"))).isNull()
        assertThat(parseTimestamp(JsonNull)).isNull()
        assertThat(parseTimestamp(null)).isNull()
    }

    @Test fun expiryParserRules() {
        val now = 1_000_000_000_000L
        assertThat(ExpiryParser.parse(JsonPrimitive(1700000900000L), null, now)).isEqualTo(1700000900000L to false)
        assertThat(ExpiryParser.parse(JsonPrimitive(1700000900), null, now)).isEqualTo(1700000900_000L to false)
        assertThat(ExpiryParser.parse(JsonPrimitive("1700000900"), null, now)).isEqualTo(1700000900_000L to false)
        assertThat(ExpiryParser.parse(JsonPrimitive(42), JsonPrimitive(120), now)).isEqualTo(now + 120_000 to true)
        assertThat(ExpiryParser.parse(null, null, now)).isEqualTo(now + 3_600_000 to true)
        assertThat(ExpiryParser.parse(null, JsonPrimitive(-5), now)).isEqualTo(now + 3_600_000 to true)
        assertThat(ExpiryParser.parse(JsonPrimitive("garbage"), null, now)).isEqualTo(now + 3_600_000 to true)
    }

    @Test fun entityDecoding() {
        assertThat(decodeEntities("a &amp; b &lt;c&gt; &quot;d&quot; &#65; &#x42;")).isEqualTo("a & b <c> \"d\" A B")
        assertThat(decodeEntities("&bogus; &#99999999;")).isEqualTo("&bogus; &#99999999;")
    }

    @Test fun randomIdsUseWebsiteAlphabetAndLength() {
        repeat(50) {
            val id = RandomIds.next(10)
            assertThat(id).hasLength(10)
            assertThat(id).matches("[abcdefghjkmnpqrstuvwxyz23456789]+")
        }
        assertThat(setOf(RandomIds.next(16), RandomIds.next(16), RandomIds.next(16))).hasSize(3)
    }

    @Test fun statusTaxonomy() {
        assertThat(kindForStatus(429)).isEqualTo(ErrorKind.RATE_LIMITED)
        assertThat(kindForStatus(404)).isEqualTo(ErrorKind.NOT_FOUND)
        assertThat(kindForStatus(401)).isEqualTo(ErrorKind.GONE)
        assertThat(kindForStatus(500)).isEqualTo(ErrorKind.PROVIDER_DOWN)
        assertThat(kindForStatus(418)).isEqualTo(ErrorKind.UNKNOWN)
    }

    @Test fun unexpectedExceptionsMap() {
        assertThat(mapUnexpected(java.net.SocketTimeoutException())).isEqualTo(ErrorKind.NETWORK)
        assertThat(mapUnexpected(java.net.UnknownHostException())).isEqualTo(ErrorKind.NETWORK)
        assertThat(mapUnexpected(kotlinx.serialization.SerializationException("x"))).isEqualTo(ErrorKind.MALFORMED)
        assertThat(mapUnexpected(RuntimeException())).isEqualTo(ErrorKind.UNKNOWN)
    }
}
