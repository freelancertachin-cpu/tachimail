package com.tachimail.app.domain.polling

import kotlin.random.Random

/**
 * Same numbers as the website: 8 s polling, 30 s after 3 consecutive failures, back to 8 s on success.
 * Jitter (+/-15%) is new: it keeps many devices from polling in lock-step.
 */
class PollBackoff(
    private val baseMs: Long = 8_000L,
    private val slowMs: Long = 30_000L,
    private val failureThreshold: Int = 3,
    private val jitter: Double = 0.15,
    private val random: Random = Random.Default,
) {
    var consecutiveFailures: Int = 0
        private set

    fun onSuccess() { consecutiveFailures = 0 }
    fun onFailure() { consecutiveFailures++ }

    fun intervalMs(): Long = if (consecutiveFailures >= failureThreshold) slowMs else baseMs

    fun nextDelayMs(retryAfterMs: Long? = null): Long {
        val base = intervalMs()
        val j = 1.0 + (random.nextDouble() * 2 - 1) * jitter
        val delay = (base * j).toLong()
        return maxOf(delay, retryAfterMs ?: 0L)
    }
}
