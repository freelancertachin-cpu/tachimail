package com.tachimail.app.push

import com.tachimail.app.data.prefs.AppSettings

/** What background work should exist right now. Pure, so the scheduling rules are unit-tested. */
data class ScheduleDecision(val periodicCheck: Boolean, val expiryAlertDelayMs: Long?) {
    companion object {
        const val WARN_BEFORE_MS = 5 * 60_000L
        const val PERIOD_MIN = 15L

        fun of(hasActiveInbox: Boolean, expiresAtMs: Long, nowMs: Long, s: AppSettings): ScheduleDecision {
            if (!hasActiveInbox) return ScheduleDecision(false, null)
            val periodic = s.alertNewMail && s.backgroundCheck
            val warnAt = expiresAtMs - WARN_BEFORE_MS
            // Never warn after the fact: if less than the warning window remains, the in-app expiry UI already shows it.
            val delay = if (s.alertExpiry && warnAt > nowMs) warnAt - nowMs else null
            return ScheduleDecision(periodic, delay)
        }
    }
}
