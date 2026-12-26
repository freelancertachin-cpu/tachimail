package com.tachimail.app.domain.reader

import org.jsoup.Jsoup
import org.jsoup.nodes.Document
import org.jsoup.nodes.Element
import org.jsoup.safety.Cleaner
import org.jsoup.safety.Safelist

/**
 * Allow-list sanitiser for untrusted email HTML. The output is only ever shown in a WebView with JavaScript off,
 * no file/content access and network blocked (see SafeMailView), so this is one of several independent layers.
 *
 * Policy:
 *  - Only formatting/table/list tags survive. No script, style, iframe, object, embed, form, input, svg, math, meta, link, base.
 *  - No `style`, `class`, `id`, event handler or data attributes (so hidden-text tricks and CSS tracking disappear);
 *    elements that were hidden by inline style or `hidden` are removed before that, so their text does not appear.
 *  - Links: http, https and mailto only; every link gets rel="noopener noreferrer nofollow" and no target.
 *  - Images: http(s) only. They are removed unless [allowRemoteImages]; blocked images become their alt text.
 */
object HtmlSanitizer {
    const val MAX_INPUT_CHARS = 500_000

    data class Result(val html: String, val remoteImageCount: Int, val truncated: Boolean)

    private val safelist: Safelist = Safelist()
        .addTags(
            "a", "abbr", "address", "b", "big", "blockquote", "br", "caption", "center", "cite", "code", "col", "colgroup", "dd", "del", "dfn",
            "div", "dl", "dt", "em", "h1", "h2", "h3", "h4", "h5", "h6", "hr", "i", "img", "ins", "kbd", "li", "mark", "ol", "p", "pre", "q",
            "s", "samp", "small", "span", "strike", "strong", "sub", "sup", "table", "tbody", "td", "tfoot", "th", "thead", "tr", "tt", "u", "ul", "var",
        )
        .addAttributes("a", "href", "title")
        .addAttributes("img", "src", "alt", "width", "height", "title")
        .addAttributes("td", "colspan", "rowspan", "align", "valign")
        .addAttributes("th", "colspan", "rowspan", "align", "valign")
        .addAttributes("table", "border", "cellpadding", "cellspacing", "width", "align")
        .addAttributes("div", "align").addAttributes("p", "align").addAttributes("blockquote", "cite")
        .addProtocols("a", "href", "http", "https", "mailto")
        .addProtocols("img", "src", "http", "https")
        .addProtocols("blockquote", "cite", "http", "https")
        .addEnforcedAttribute("a", "rel", "noopener noreferrer nofollow")
        .preserveRelativeLinks(false)

    private val HIDDEN_STYLE = Regex(
        "display\\s*:\\s*none|visibility\\s*:\\s*hidden|font-size\\s*:\\s*0(?:px|pt|em|%)?\\s*(?:;|$|!)|opacity\\s*:\\s*0(?:\\.0+)?\\s*(?:;|$|!)|max-height\\s*:\\s*0|mso-hide\\s*:\\s*all|width\\s*:\\s*0(?:px)?\\s*;?\\s*height\\s*:\\s*0",
        RegexOption.IGNORE_CASE,
    )
    private const val REMOVE_OUTRIGHT = "script,style,iframe,frame,frameset,object,embed,applet,form,input,button,select,textarea,svg,math,meta,link,base,noscript,template,head,title,audio,video,source,track,canvas,map,area,dialog"

    fun sanitize(rawHtml: String, allowRemoteImages: Boolean): Result {
        val truncated = rawHtml.length > MAX_INPUT_CHARS
        val input = if (truncated) rawHtml.take(MAX_INPUT_CHARS) else rawHtml
        val dirty: Document = Jsoup.parse(input)
        dirty.select(REMOVE_OUTRIGHT).remove()
        dirty.select("[hidden],[style],[aria-hidden=true]").forEach { e ->
            if (e.hasAttr("hidden") || (e.hasAttr("style") && HIDDEN_STYLE.containsMatchIn(e.attr("style")))) e.remove()
        }
        val clean: Document = Cleaner(safelist).clean(dirty)
        var remote = 0
        for (img in clean.select("img").toList()) {
            val src = img.attr("src")
            if (src.isBlank()) { replaceWithAlt(img); continue }
            remote++
            if (!allowRemoteImages) replaceWithAlt(img)
        }
        for (a in clean.select("a[target]")) a.removeAttr("target")
        clean.outputSettings().prettyPrint(false)
        return Result(clean.body().html(), remote, truncated)
    }

    private fun replaceWithAlt(img: Element) {
        val alt = img.attr("alt").trim()
        if (alt.isEmpty()) img.remove() else img.replaceWith(Element("span").text("[$alt]"))
    }

    /** Plain-text rendering for "view as text": no markup at all, so it can be shown without a WebView. */
    fun toPlainText(rawHtml: String): String {
        val doc = Jsoup.parse(rawHtml.take(MAX_INPUT_CHARS))
        doc.select(REMOVE_OUTRIGHT).remove()
        doc.select("[hidden],[style]").forEach { e -> if (e.hasAttr("hidden") || HIDDEN_STYLE.containsMatchIn(e.attr("style"))) e.remove() }
        doc.select("br").append("\\n"); doc.select("p,div,tr,li,h1,h2,h3,h4,h5,h6,blockquote,table").prepend("\\n\\n")
        return doc.text().replace("\\n", "\n").replace(Regex("[ \\t]+\n"), "\n").replace(Regex("\n{3,}"), "\n\n").trim()
    }
}
