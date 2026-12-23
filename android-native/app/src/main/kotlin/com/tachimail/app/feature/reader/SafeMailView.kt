package com.tachimail.app.feature.reader

import android.graphics.Color as AColor
import android.view.View
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import com.tachimail.app.domain.reader.RequestPolicy
import java.io.ByteArrayInputStream

/** Mutable bridge between Compose state and the WebViewClient (which outlives recompositions). */
class MailViewHolder { @Volatile var allowImages: Boolean = false; @Volatile var onLink: (String) -> Unit = {} }

/**
 * The only place untrusted email HTML is rendered. Layers, each sufficient on its own for the threat named:
 *  1. input is allow-list sanitised (HtmlSanitizer) and wrapped with a CSP (ReaderHtml);
 *  2. JavaScript is disabled and no JavaScript interface exists, so there is no bridge into the app;
 *  3. file and content access are off; mixed content is never allowed; no DOM storage, cache or form data;
 *  4. every request goes through [RequestPolicy]; navigation never happens in the WebView (links go to our dialog);
 *  5. network loads are blocked entirely unless the user allowed images for this message.
 */
@Composable
fun SafeMailView(documentHtml: String, allowImages: Boolean, onLink: (String) -> Unit, modifier: Modifier = Modifier) {
    val holder = remember { MailViewHolder() }
    holder.allowImages = allowImages
    holder.onLink = onLink
    AndroidView(
        modifier = modifier,
        factory = { ctx ->
            WebView(ctx).apply {
                setBackgroundColor(AColor.TRANSPARENT)
                if (android.os.Build.VERSION.SDK_INT >= 26) importantForAutofill = View.IMPORTANT_FOR_AUTOFILL_NO_EXCLUDE_DESCENDANTS
                isLongClickable = false
                with(settings) {
                    javaScriptEnabled = false
                    javaScriptCanOpenWindowsAutomatically = false
                    allowFileAccess = false
                    allowContentAccess = false
                    domStorageEnabled = false
                    databaseEnabled = false
                    setGeolocationEnabled(false)
                    setSupportMultipleWindows(false)
                    mediaPlaybackRequiresUserGesture = true
                    cacheMode = WebSettings.LOAD_NO_CACHE
                    mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                    textZoom = (ctx.resources.configuration.fontScale * 100).toInt().coerceIn(80, 200)
                    saveFormData = false
                }
                webViewClient = object : WebViewClient() {
                    override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                        if (request.hasGesture() || !request.isForMainFrame) holder.onLink(request.url.toString())
                        return true // the WebView itself never navigates
                    }
                    override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                        if (RequestPolicy.allow(request.url.toString(), request.isForMainFrame, request.method, holder.allowImages)) null
                        else WebResourceResponse("text/plain", "utf-8", 403, "Blocked", emptyMap(), ByteArrayInputStream(ByteArray(0)))
                    override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean = true
                }
            }
        },
        update = { wv ->
            val key = documentHtml.hashCode() to allowImages
            if (wv.tag != key) {
                wv.tag = key
                wv.settings.blockNetworkLoads = !allowImages
                wv.loadDataWithBaseURL(null, documentHtml, "text/html", "utf-8", null)
            }
        },
        onRelease = { wv -> wv.stopLoading(); wv.destroy() },
    )
}
