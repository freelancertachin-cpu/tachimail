package com.tachimail.app.domain.reader

import com.google.common.truth.Truth.assertThat
import com.google.common.truth.Truth.assertWithMessage
import org.junit.Test

class HtmlSanitizerTest {
    private fun clean(h: String, img: Boolean = false) = HtmlSanitizer.sanitize(h, img).html.lowercase()

    private val hostile = listOf(
        "<script>alert(1)</script>",
        "<img src=x onerror=alert(1)>",
        "<svg onload=alert(1)><circle/></svg>",
        "<iframe src=\"https://evil.example\"></iframe>",
        "<a href=\"javascript:alert(1)\">x</a>",
        "<a href=\" JaVaScRiPt:alert(1)\">x</a>",
        "<a href=\"java\tscript:alert(1)\">x</a>",
        "<a href=\"data:text/html;base64,PHNjcmlwdD4=\">x</a>",
        "<a href=\"vbscript:msgbox(1)\">x</a>",
        "<a href=\"file:///etc/passwd\">x</a>",
        "<a href=\"intent://scan/#Intent;scheme=zxing;end\">x</a>",
        "<body onload=alert(1)>hi",
        "<div style=\"background:url(https://evil.example/t.gif)\">x</div>",
        "<style>@import url(https://evil.example/x.css);</style>x",
        "<link rel=stylesheet href=https://evil.example/x.css>",
        "<meta http-equiv=refresh content=\"0;url=https://evil.example\">",
        "<base href=\"https://evil.example/\">",
        "<form action=\"https://evil.example\"><input name=p><button>go</button></form>",
        "<object data=\"https://evil.example/x.swf\"></object><embed src=\"https://evil.example/x\">",
        "<math><mtext><script>alert(1)</script></mtext></math>",
        "<img src=\"data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=\">",
        "<video src=\"https://evil.example/v.mp4\" autoplay></video>",
        "<noscript><img src=x onerror=alert(1)></noscript>",
        "<template><script>alert(1)</script></template>",
        "<<script>script>alert(1)<</script>/script>",
        "<a href=\"https://ok.example\" onclick=\"alert(1)\" target=\"_blank\">x</a>",
    )

    @Test fun hostileCorpusLeavesNoActiveContent() {
        val banned = listOf("<script", "onerror", "onload", "onclick", "javascript:", "vbscript:", "<iframe", "<object", "<embed", "<svg", "<math", "<form", "<input",
            "<link", "<meta", "<base", "<style", "style=", "data:", "file:", "intent:", "<video", "target=", "@import")
        for (h in hostile) {
            val out = clean(h, img = true)
            for (b in banned) assertWithMessage("`$b` survived in `$out` from `$h`").that(out).doesNotContain(b)
        }
    }

    @Test fun linksKeepOnlyHttpHttpsMailtoAndGetRel() {
        val out = HtmlSanitizer.sanitize("<a href=\"https://a.example/x\">a</a><a href=\"mailto:x@y.z\">m</a><a href=\"/relative\">r</a><a href=\"ftp://f\">f</a>", false).html
        assertThat(out).contains("href=\"https://a.example/x\"")
        assertThat(out).contains("href=\"mailto:x@y.z\"")
        assertThat(out).contains("rel=\"noopener noreferrer nofollow\"")
        assertThat(out).doesNotContain("/relative")
        assertThat(out).doesNotContain("ftp:")
    }

    @Test fun remoteImagesAreRemovedByDefaultAndCounted() {
        val h = "<p>hi</p><img src=\"https://t.example/p.gif\"><img src=\"https://t.example/q.png\" alt=\"Logo\">"
        val r = HtmlSanitizer.sanitize(h, allowRemoteImages = false)
        assertThat(r.remoteImageCount).isEqualTo(2)
        assertThat(r.html).doesNotContain("<img")
        assertThat(r.html).contains("[Logo]")
        val on = HtmlSanitizer.sanitize(h, allowRemoteImages = true)
        assertThat(on.html).contains("<img")
        assertThat(on.html).contains("https://t.example/p.gif")
    }

    @Test fun hiddenTextTricksAreRemovedBeforeAttributesAreStripped() {
        val out = clean("<div style=\"display:none\">SECRET-HIDDEN</div><span hidden>HIDDEN2</span><p style=\"font-size:0\">HIDDEN3</p><p>visible</p>")
        assertThat(out).contains("visible")
        assertThat(out).doesNotContain("secret-hidden")
        assertThat(out).doesNotContain("hidden2")
        assertThat(out).doesNotContain("hidden3")
    }

    @Test fun formattingAndTablesSurvive() {
        val out = clean("<table border=1><tr><td colspan=2><b>Bold</b> <i>it</i></td></tr></table><ul><li>one</li></ul><h1>T</h1>")
        for (t in listOf("<table", "<td", "<b>", "<i>", "<ul>", "<li>", "<h1>")) assertThat(out).contains(t)
    }

    @Test fun oversizedInputIsTruncatedNotRejected() {
        val r = HtmlSanitizer.sanitize("<p>" + "a".repeat(HtmlSanitizer.MAX_INPUT_CHARS + 10) + "</p>", false)
        assertThat(r.truncated).isTrue()
        assertThat(r.html).isNotEmpty()
    }

    @Test fun deeplyNestedAndMalformedMarkupDoesNotThrow() {
        for (h in listOf("<div>".repeat(20000), "<a href=\"", "<".repeat(5000), "\u0000<p>\uD800</p>", "")) HtmlSanitizer.sanitize(h, true)
    }

    @Test fun plainTextViewHasNoMarkupOrHiddenText() {
        val t = HtmlSanitizer.toPlainText("<style>x{}</style><p>Hello <b>world</b></p><div style=\"display:none\">nope</div><p>Line two</p><script>evil()</script>")
        assertThat(t).contains("Hello world")
        assertThat(t).contains("Line two")
        assertThat(t).doesNotContain("nope")
        assertThat(t).doesNotContain("evil")
        assertThat(t).doesNotContain("<")
    }
}
