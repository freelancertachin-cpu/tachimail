package com.tachimail.app.data.repo

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.MailException
import com.tachimail.app.data.provider.MessageBody
import com.tachimail.app.domain.extract.Level
import kotlinx.coroutines.delay
import kotlinx.coroutines.test.currentTime
import kotlinx.coroutines.test.runTest
import org.junit.Test

class InsightStoreTest {
    private fun item(id: String, subject: String = "s") = SyncItem(id, "a@b.c", "A", subject, 1_700_000_000_000L)
    private val codeBody = MessageBody(null, "Your verification code is 482913")
    private val plainBody = MessageBody(null, "Hello, no codes here.")

    @Test fun detectsCodesAndStoresOnlySmallInsights() = runTest {
        val s = InsightStore()
        s.sync("x@t", listOf(item("1"), item("2"))) { id -> if (id == "1") codeBody else plainBody }
        val m = s.insights.value
        assertThat(m["1"]!!.hasCode).isTrue(); assertThat(m["1"]!!.code).isEqualTo("482913"); assertThat(m["1"]!!.level).isEqualTo(Level.STRONG)
        assertThat(m["2"]!!.hasCode).isFalse(); assertThat(m["2"]!!.code).isNull()
    }

    @Test fun doesNotRefetchKnownMessages() = runTest {
        val s = InsightStore(); var fetches = 0
        val fetch: suspend (String) -> MessageBody = { fetches++; codeBody }
        s.sync("x@t", listOf(item("1")), fetch); s.sync("x@t", listOf(item("1"), item("2")), fetch)
        assertThat(fetches).isEqualTo(2)
    }

    @Test fun switchingAddressDropsOldInsights() = runTest {
        val s = InsightStore()
        s.sync("x@t", listOf(item("1"))) { codeBody }
        s.sync("y@t", listOf(item("9"))) { plainBody }
        assertThat(s.insights.value.keys).containsExactly("9")
        s.sync(null, emptyList()) { codeBody }
        assertThat(s.insights.value).isEmpty()
    }

    @Test fun failedFetchesAreRetriedThenGivenUp() = runTest {
        val s = InsightStore(maxAttempts = 3); var calls = 0
        val fetch: suspend (String) -> MessageBody = { calls++; throw MailException(ErrorKind.NETWORK) }
        repeat(6) { s.sync("x@t", listOf(item("1")), fetch) }
        assertThat(calls).isEqualTo(3)
        assertThat(s.insights.value).isEmpty()
    }

    @Test fun oneFailureDoesNotBlockOthers() = runTest {
        val s = InsightStore()
        s.sync("x@t", listOf(item("bad"), item("ok"))) { id -> if (id == "bad") throw MailException(ErrorKind.PROVIDER_DOWN) else codeBody }
        assertThat(s.insights.value.keys).containsExactly("ok")
    }

    @Test fun onlyNewestMessagesAreAnalysedAndConcurrencyIsBounded() = runTest {
        val s = InsightStore(concurrency = 2, maxMessages = 5)
        var active = 0; var peak = 0; val fetched = mutableListOf<String>()
        s.sync("x@t", (1..9).map { item("m$it") }) { id ->
            active++; peak = maxOf(peak, active); fetched += id; delay(100); active--; plainBody
        }
        assertThat(fetched).containsExactly("m1", "m2", "m3", "m4", "m5")
        assertThat(peak).isEqualTo(2)
        assertThat(currentTime).isEqualTo(300) // 5 fetches, 2 at a time: ceil(5/2)=3 rounds
    }

    @Test fun subjectOnlyCodesAreFound() = runTest {
        val s = InsightStore()
        s.sync("x@t", listOf(item("1", "123456 is your verification code"))) { plainBody }
        assertThat(s.insights.value["1"]!!.hasCode).isTrue()
    }
}
