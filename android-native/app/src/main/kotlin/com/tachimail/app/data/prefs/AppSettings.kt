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
    val notificationDetail: NotificationDetail = NotificationDetail.MINIMAL,
)
