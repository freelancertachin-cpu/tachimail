package com.tachimail.app.domain.session

object ExpiryPolicy {
    const val WARN_MS = 5 * 60_000L

    fun remainingMs(now: Long, expiresAt: Long): Long = (expiresAt - now).coerceAtLeast(0)
    fun isExpired(now: Long, expiresAt: Long): Boolean = now >= expiresAt
    fun isExpiring(now: Long, expiresAt: Long): Boolean = !isExpired(now, expiresAt) && expiresAt - now <= WARN_MS

    /** "mm:ss" for under an hour, "h:mm:ss" otherwise. ASCII digits on purpose (see localisation notes). */
    fun format(ms: Long): String {
        val total = ms.coerceAtLeast(0) / 1000
        val h = total / 3600; val m = total % 3600 / 60; val s = total % 60
        return if (h > 0) "%d:%02d:%02d".format(h, m, s) else "%02d:%02d".format(m, s)
    }
}
