package com.tachimail.app

import android.view.View
import android.view.ViewGroup
import android.webkit.WebSettings
import android.webkit.WebView
import androidx.compose.ui.Modifier
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.activity.ComponentActivity
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.google.common.truth.Truth.assertThat
import com.tachimail.app.feature.reader.SafeMailView
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith

/**
 * Loads a deliberately hostile document straight into the reader WebView (bypassing the sanitiser, so this tests the WebView
 * layer on its own) on a real Android WebView and checks that the hardening holds.
 */
@RunWith(AndroidJUnit4::class)
class SafeMailViewDeviceTest {
    @get:Rule val rule = createAndroidComposeRule<ComponentActivity>()

    private val hostile = "<!doctype html><html><head><title>clean</title></head><body><p id=t>hello reader</p>" +
        "<script>document.title='pwned'</script><img src=\"https://example.invalid/track.png\">" +
        "<a href=\"https://evil.example/\">x</a></body></html>"

    private fun findWebView(v: View): WebView? {
        if (v is WebView) return v
        if (v is ViewGroup) for (i in 0 until v.childCount) findWebView(v.getChildAt(i))?.let { return it }
        return null
    }

    /** WebView methods must be called on the main thread. */
    private fun loaded(set: (WebView) -> Unit): Boolean = rule.runOnUiThread {
        val v = findWebView(rule.activity.window.decorView)
        if (v != null) set(v)
        v != null && v.contentHeight > 0
    }

    @Test fun webViewIsHardenedAndDoesNotRunScripts() {
        var links = 0
        rule.setContent { SafeMailView(hostile, allowImages = false, onLink = { links++ }, modifier = Modifier) }
        var wv: WebView? = null
        rule.waitUntil(15_000) { loaded { wv = it } }
        rule.runOnUiThread {
            val s = wv!!.settings
            assertThat(s.javaScriptEnabled).isFalse()
            assertThat(s.allowFileAccess).isFalse()
            assertThat(s.allowContentAccess).isFalse()
            assertThat(s.domStorageEnabled).isFalse()
            assertThat(s.mixedContentMode).isEqualTo(WebSettings.MIXED_CONTENT_NEVER_ALLOW)
            assertThat(s.blockNetworkLoads).isTrue()
            assertThat(wv!!.title).isNotEqualTo("pwned") // the inline script did not run
        }
        assertThat(links).isEqualTo(0) // nothing navigated or opened by itself
    }

    @Test fun allowingImagesOnlyUnblocksNetworkLoadsForThatView() {
        rule.setContent { SafeMailView(hostile, allowImages = true, onLink = {}, modifier = Modifier) }
        var wv: WebView? = null
        rule.waitUntil(15_000) { loaded { wv = it } }
        rule.runOnUiThread {
            assertThat(wv!!.settings.blockNetworkLoads).isFalse()
            assertThat(wv!!.settings.javaScriptEnabled).isFalse() // still no scripts
            assertThat(wv!!.title).isNotEqualTo("pwned")
        }
    }
}
