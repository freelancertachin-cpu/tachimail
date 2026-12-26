package com.tachimail.app.data.provider

import com.tachimail.app.core.common.Clock

/** Per-provider breaker: opens after [threshold] consecutive failures for [openMs], then lets one probe through. */
class CircuitBreaker(private val clock: Clock, private val threshold: Int = 3, private val openMs: Long = 60_000L) {
    private var failures = 0
    private var openUntil = 0L

    @Synchronized fun isOpen(): Boolean = clock.now() < openUntil
    @Synchronized fun onSuccess() { failures = 0; openUntil = 0L }
    @Synchronized fun onFailure() { failures++; if (failures >= threshold) openUntil = clock.now() + openMs }
}
