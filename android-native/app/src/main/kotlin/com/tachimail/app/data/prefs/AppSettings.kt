package com.tachimail.app.data.prefs

enum class ThemeMode { SYSTEM, LIGHT, DARK }

enum class NotificationDetail { MINIMAL, SENDER, SUBJECT }

/** Language tag: "" = follow system, otherwise "en" or "bn". */
object LanguageTag {
    const val SYSTEM = ""
    const val EN = "en"
    const val BN = "bn"
    val all = listOf(SYSTEM, EN, BN)
}

data class AppSettings(
    val themeMode: ThemeMode = ThemeMode.SYSTEM,
    val language: String = LanguageTag.SYSTEM,
    val maskCodes: Boolean = false,
    val keepHistory: Boolean = true,
    val secureReader: Boolean = false,
    val clearClipboard: Boolean = true,
    val alertNewMail: Boolean = true,
    val alertExpiry: Boolean = false,
    /** Opt-in periodic check (about every 15+ min, not real-time). Off by default: it makes network requests while the app is closed. */
    val backgroundCheck: Boolean = false,
    val notificationDetail: NotificationDetail = NotificationDetail.MINIMAL,
    /** First-run setup finished (Continue tapped). Permission states are NEVER stored: Android is the source of truth. */
    val onboardingDone: Boolean = false,
    /** The system notification prompt has been shown at least once (needed only to tell "never asked" from "permanently denied"). */
    val notifPromptAsked: Boolean = false,
)
