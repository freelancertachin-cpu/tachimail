package com.tachimail.app.domain

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.domain.polling.PollBackoff
import com.tachimail.app.domain.session.ExpiryPolicy
import org.junit.Test
import kotlin.random.Random

class PollAndExpiryTest {
    @Test fun baseIntervalIs8sWithinJitter() {
        val b = PollBackoff(random = Random(1))
        repeat(200) { assertThat(b.nextDelayMs()).isAtLeast(6_800L); assertThat(b.nextDelayMs()).isAtMost(9_200L) }
    }

    @Test fun slowsTo30sAfterThreeFailuresAndRecovers() {
        val b = PollBackoff(random = Random(2))
        b.onFailure(); b.onFailure()
        assertThat(b.intervalMs()).isEqualTo(8_000)
        b.onFailure()
        assertThat(b.intervalMs()).isEqualTo(30_000)
        repeat(100) { assertThat(b.nextDelayMs()).isAtLeast(25_500L) }
        b.onSuccess()
        assertThat(b.intervalMs()).isEqualTo(8_000)
    }

    @Test fun retryAfterRaisesTheDelay() {
        assertThat(PollBackoff(random = Random(3)).nextDelayMs(retryAfterMs = 20_000)).isAtLeast(20_000L)
    }

    @Test fun expiryPhases() {
        val exp = 10_000_000L
        assertThat(ExpiryPolicy.isExpired(exp - 1, exp)).isFalse()
        assertThat(ExpiryPolicy.isExpired(exp, exp)).isTrue()
        assertThat(ExpiryPolicy.isExpiring(exp - 5 * 60_000, exp)).isTrue()
        assertThat(ExpiryPolicy.isExpiring(exp - 5 * 60_000 - 1, exp)).isFalse()
        assertThat(ExpiryPolicy.isExpiring(exp, exp)).isFalse()
        assertThat(ExpiryPolicy.remainingMs(exp + 5, exp)).isEqualTo(0)
    }

    @Test fun formatting() {
        assertThat(ExpiryPolicy.format(0)).isEqualTo("00:00")
        assertThat(ExpiryPolicy.format(59_999)).isEqualTo("00:59")
        assertThat(ExpiryPolicy.format(47 * 60_000L + 12_000)).isEqualTo("47:12")
        assertThat(ExpiryPolicy.format(3_600_000)).isEqualTo("1:00:00")
        assertThat(ExpiryPolicy.format(-5)).isEqualTo("00:00")
    }
}
