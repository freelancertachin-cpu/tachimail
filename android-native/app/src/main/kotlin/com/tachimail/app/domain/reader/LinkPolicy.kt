package com.tachimail.app.domain.reader

import com.tachimail.app.domain.extract.LinkResult
import com.tachimail.app.domain.extract.LinkWarning
import com.tachimail.app.domain.extract.OtpExtractor

/** What the app may do with a link tapped inside an email. Anything but WEB/MAIL is refused outright. */
enum class LinkKind { WEB, MAIL, BLOCKED }

data class LinkInfo(
    val url: String,
    val kind: LinkKind,
    /** Host shown prominently in the confirmation dialog (empty for mailto/blocked). */
    val host: String,
    val warnings: List<LinkWarning>,
)

object LinkPolicy {
    fun classify(url: String): LinkKind {
        val u = url.trim()
        val scheme = u.substringBefore(':', "").lowercase()
        if (u.any { it.code < 0x20 }) return LinkKind.BLOCKED
        return when (scheme) {
            "http", "https" -> if (u.length > 4096) LinkKind.BLOCKED else LinkKind.WEB
            "mailto" -> LinkKind.MAIL
            else -> LinkKind.BLOCKED
        }
    }

    fun inspect(url: String, anchorText: String = ""): LinkInfo {
        val u = url.trim()
        return when (val k = classify(u)) {
            LinkKind.WEB -> {
                val r: LinkResult? = OtpExtractor.inspect(u, anchorText)
                // An unparsable web URL is not opened.
                if (r == null) LinkInfo(u, LinkKind.BLOCKED, "", emptyList()) else LinkInfo(u, k, r.host, r.warnings)
            }
            else -> LinkInfo(u, k, "", emptyList())
        }
    }
}
