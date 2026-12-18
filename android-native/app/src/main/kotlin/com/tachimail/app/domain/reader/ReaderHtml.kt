package com.tachimail.app.domain.reader

/** Wraps sanitised body HTML in a minimal document with a strict CSP and theme colours. */
object ReaderHtml {
    fun escape(s: String) = buildString(s.length + 16) {
        for (c in s) when (c) { '&' -> append("&amp;"); '<' -> append("&lt;"); '>' -> append("&gt;"); '"' -> append("&quot;"); '\'' -> append("&#39;"); else -> append(c) }
    }

    private val URL = Regex("https?://[^\\s<>\"']+", RegexOption.IGNORE_CASE)
    private val TAIL = Regex("[.,;:!?)\\]}]+$")

    /** Plain-text mail rendered as escaped, pre-wrapped HTML; bare URLs become links (which still go through the dialog). */
    fun textToHtml(text: String): String {
        val t = text.take(HtmlSanitizer.MAX_INPUT_CHARS)
        val sb = StringBuilder(); var last = 0
        for (m in URL.findAll(t)) {
            sb.append(escape(t.substring(last, m.range.first)))
            val raw = m.value; val url = raw.replace(TAIL, ""); val tail = raw.substring(url.length)
            sb.append("<a href=\"").append(escape(url)).append("\" rel=\"noopener noreferrer nofollow\">").append(escape(url)).append("</a>").append(escape(tail))
            last = m.range.last + 1
        }
        sb.append(escape(t.substring(last)))
        return "<div style=\"white-space:pre-wrap\">$sb</div>"
    }

    const val CSP_NO_IMAGES = "default-src 'none'; img-src 'none'; style-src 'unsafe-inline'"
    const val CSP_IMAGES = "default-src 'none'; img-src https:; style-src 'unsafe-inline'"

    /** [bg]/[fg]/[link] are CSS colours like "#1B1B1F" (never user-controlled). */
    fun document(bodyHtml: String, allowImages: Boolean, bg: String, fg: String, link: String): String =
        "<!doctype html><html><head><meta charset=\"utf-8\">" +
            "<meta http-equiv=\"Content-Security-Policy\" content=\"${if (allowImages) CSP_IMAGES else CSP_NO_IMAGES}\">" +
            "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">" +
            "<style>html,body{margin:0;padding:0;background:$bg;color:$fg;}" +
            "body{padding:12px;font-family:sans-serif;font-size:16px;line-height:1.5;word-wrap:break-word;overflow-wrap:anywhere;}" +
            "a{color:$link;}img{max-width:100%;height:auto;}table{max-width:100%;}pre,code{white-space:pre-wrap;}" +
            "blockquote{margin:8px 0 8px 8px;padding-left:8px;border-left:3px solid #8888;}</style></head><body>$bodyHtml</body></html>"
}
