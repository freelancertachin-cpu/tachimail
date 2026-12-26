package com.tachimail.app.domain.reader

/**
 * Decides which sub-resource requests the reader WebView may make. The sanitised document contains no scripts,
 * styles, frames or forms, so the only legitimate sub-resources are images, and only after the user opted in
 * for that single message. Everything else (including every main-frame navigation) is blocked here.
 */
object RequestPolicy {
    fun allow(url: String, isMainFrame: Boolean, method: String, allowImages: Boolean): Boolean {
        val scheme = url.substringBefore(':', "").lowercase()
        // Main frame: only our own document (loaded with loadDataWithBaseURL, i.e. about:/data:). Never a network page.
        if (isMainFrame) return scheme == "about" || scheme == "data"
        if (scheme == "about") return true
        if (scheme == "data") return false // sanitiser removes data: images; refuse any that sneak in
        if (!allowImages) return false
        return method.equals("GET", true) && scheme == "https"
    }
}
