package com.tachimail.app.domain.reader

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.domain.extract.LinkWarning
import org.junit.Test

class LinkPolicyTest {
    @Test fun onlyWebAndMailtoAreAllowed() {
        assertThat(LinkPolicy.classify("https://a.example")).isEqualTo(LinkKind.WEB)
        assertThat(LinkPolicy.classify("HTTP://a.example")).isEqualTo(LinkKind.WEB)
        assertThat(LinkPolicy.classify("mailto:a@b.c")).isEqualTo(LinkKind.MAIL)
        for (u in listOf("javascript:alert(1)", "data:text/html,x", "file:///etc/passwd", "intent://x#Intent;end", "content://x", "tel:123", "sms:1", "market://details?id=x", "ftp://x", "about:blank", "", "//evil.example", "/relative", "https://a.example/\u0000x"))
            assertThat(LinkPolicy.classify(u)).isEqualTo(LinkKind.BLOCKED)
    }

    @Test fun overlongUrlIsBlocked() {
        assertThat(LinkPolicy.classify("https://a.example/" + "x".repeat(5000))).isEqualTo(LinkKind.BLOCKED)
    }

    @Test fun inspectShowsHostAndSpotsDeceptiveLinks() {
        val ok = LinkPolicy.inspect("https://example.com/verify?t=1", "Verify")
        assertThat(ok.kind).isEqualTo(LinkKind.WEB); assertThat(ok.host).isEqualTo("example.com"); assertThat(ok.warnings).isEmpty()
        assertThat(LinkPolicy.inspect("http://192.168.0.1/x").warnings).containsAtLeast(LinkWarning.IP, LinkWarning.HTTP)
        assertThat(LinkPolicy.inspect("https://xn--pple-43d.com/").warnings).contains(LinkWarning.PUNY)
        assertThat(LinkPolicy.inspect("https://paypal.com@evil.example.net/").warnings).contains(LinkWarning.USER)
        assertThat(LinkPolicy.inspect("https://evil.example.net/a", "https://paypal.com/login").warnings).contains(LinkWarning.MISMATCH)
        assertThat(LinkPolicy.inspect("https://a.b.c.d.e.example.com/").warnings).contains(LinkWarning.SUB)
    }

    @Test fun unparsableWebUrlIsNotOpened() {
        assertThat(LinkPolicy.inspect("https://").kind).isEqualTo(LinkKind.BLOCKED)
    }

    @Test fun mailtoHasNoHostAndNoWarnings() {
        val m = LinkPolicy.inspect("mailto:a@b.c")
        assertThat(m.kind).isEqualTo(LinkKind.MAIL); assertThat(m.host).isEmpty(); assertThat(m.warnings).isEmpty()
    }
}

class RequestPolicyTest {
    @Test fun mainFrameNeverGoesToTheNetwork() {
        assertThat(RequestPolicy.allow("https://evil.example/", true, "GET", true)).isFalse()
        assertThat(RequestPolicy.allow("http://evil.example/", true, "GET", false)).isFalse()
        assertThat(RequestPolicy.allow("file:///data/x", true, "GET", true)).isFalse()
        assertThat(RequestPolicy.allow("about:blank", true, "GET", false)).isTrue()
        assertThat(RequestPolicy.allow("data:text/html,x", true, "GET", false)).isTrue()
    }

    @Test fun subresourcesAreBlockedUnlessImagesAreAllowedAndHttpsGet() {
        assertThat(RequestPolicy.allow("https://t.example/p.gif", false, "GET", false)).isFalse()
        assertThat(RequestPolicy.allow("https://t.example/p.gif", false, "GET", true)).isTrue()
        assertThat(RequestPolicy.allow("http://t.example/p.gif", false, "GET", true)).isFalse()
        assertThat(RequestPolicy.allow("https://t.example/p", false, "POST", true)).isFalse()
        assertThat(RequestPolicy.allow("file:///sdcard/x.png", false, "GET", true)).isFalse()
        assertThat(RequestPolicy.allow("content://x/y", false, "GET", true)).isFalse()
        assertThat(RequestPolicy.allow("data:image/png;base64,AA", false, "GET", true)).isFalse()
    }
}

class ReaderHtmlTest {
    @Test fun textIsEscapedAndUrlsBecomeLinks() {
        val h = ReaderHtml.textToHtml("<script>x</script> see https://a.example/p?x=1&y=2, ok")
        assertThat(h).doesNotContain("<script>")
        assertThat(h).contains("&lt;script&gt;")
        assertThat(h).contains("href=\"https://a.example/p?x=1&amp;y=2\"")
        assertThat(h).contains("</a>, ok")
    }

    @Test fun attributeBreakoutInUrlsIsEscaped() {
        val h = ReaderHtml.textToHtml("https://a.example/\" onmouseover=\"alert(1)")
        assertThat(h).doesNotContain("\" onmouseover")
    }

    @Test fun documentCarriesAStrictCspWithoutImagesByDefault() {
        val d = ReaderHtml.document("<p>x</p>", false, "#000000", "#FFFFFF", "#2049CF")
        assertThat(d).contains("default-src 'none'")
        assertThat(d).contains("img-src 'none'")
        assertThat(d).doesNotContain("script-src")
        val i = ReaderHtml.document("<p>x</p>", true, "#000000", "#FFFFFF", "#2049CF")
        assertThat(i).contains("img-src https:")
    }

    @Test fun emptyAndHugeTextDoNotThrow() {
        ReaderHtml.textToHtml(""); ReaderHtml.textToHtml("x".repeat(HtmlSanitizer.MAX_INPUT_CHARS * 2))
    }
}
