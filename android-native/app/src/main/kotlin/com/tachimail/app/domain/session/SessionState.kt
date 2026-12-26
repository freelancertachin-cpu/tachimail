package com.tachimail.app.domain.session

import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle

enum class Phase { LOADING, IDLE, ACTIVE, EXPIRED, UNAVAILABLE, CREATE_FAILED }

/**
 * Structural session state. "Expiring" (<= 5 min) is derived from the clock by ExpiryPolicy and is not stored,
 * so the repository never has to emit once per second.
 */
data class SessionState(
    val phase: Phase = Phase.LOADING,
    val inbox: InboxHandle? = null,
    val usedFallback: Boolean = false,
    val error: ErrorKind? = null,
    /** True while a new inbox is being created. The previous inbox (if any) stays usable meanwhile. */
    val creating: Boolean = false,
) {
    val activeInbox: InboxHandle? get() = if (phase == Phase.ACTIVE) inbox else null
}
