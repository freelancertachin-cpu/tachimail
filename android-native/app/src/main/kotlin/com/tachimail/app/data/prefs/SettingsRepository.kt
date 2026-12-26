package com.tachimail.app.data.prefs

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.catch
import kotlinx.coroutines.flow.map
import java.io.IOException
import javax.inject.Inject
import javax.inject.Singleton

@Singleton
class SettingsRepository @Inject constructor(private val store: DataStore<Preferences>) {

    suspend fun current(): AppSettings = settings.first()

    val settings: Flow<AppSettings> = store.data
        .catch { if (it is IOException) emit(androidx.datastore.preferences.core.emptyPreferences()) else throw it }
        .map { it.toSettings() }

    suspend fun setThemeMode(v: ThemeMode) = edit { it[K.theme] = v.name }
    suspend fun setLanguage(v: String) = edit { it[K.language] = v }
    suspend fun setMaskCodes(v: Boolean) = edit { it[K.mask] = v }
    suspend fun setKeepHistory(v: Boolean) = edit { it[K.history] = v }
    suspend fun setSecureReader(v: Boolean) = edit { it[K.secure] = v }
    suspend fun setClearClipboard(v: Boolean) = edit { it[K.clip] = v }
    suspend fun setAlertNewMail(v: Boolean) = edit { it[K.alertMail] = v }
    suspend fun setAlertExpiry(v: Boolean) = edit { it[K.alertExpiry] = v }
    suspend fun setOnboardingDone(v: Boolean) = edit { it[K.onboarding] = v }
    suspend fun setNotifPromptAsked(v: Boolean) = edit { it[K.notifAsked] = v }
    suspend fun setBackgroundCheck(v: Boolean) = edit { it[K.bgCheck] = v }
    suspend fun setNotificationDetail(v: NotificationDetail) = edit { it[K.detail] = v.name }

    private suspend fun edit(block: (androidx.datastore.preferences.core.MutablePreferences) -> Unit) {
        store.edit { block(it) }
    }

    internal object K {
        val theme = stringPreferencesKey("theme_mode")
        val language = stringPreferencesKey("language")
        val mask = booleanPreferencesKey("mask_codes")
        val history = booleanPreferencesKey("keep_history")
        val secure = booleanPreferencesKey("secure_reader")
        val clip = booleanPreferencesKey("clear_clipboard")
        val alertMail = booleanPreferencesKey("alert_new_mail")
        val alertExpiry = booleanPreferencesKey("alert_expiry")
        val detail = stringPreferencesKey("notification_detail")
        val bgCheck = booleanPreferencesKey("background_check")
        val onboarding = booleanPreferencesKey("onboarding_done")
        val notifAsked = booleanPreferencesKey("notif_prompt_asked")
    }
}

internal inline fun <reified E : Enum<E>> String?.toEnumOr(default: E): E =
    enumValues<E>().firstOrNull { it.name == this } ?: default

internal fun Preferences.toSettings(): AppSettings {
    val d = AppSettings()
    return AppSettings(
        themeMode = this[SettingsRepository.K.theme].toEnumOr(d.themeMode),
        language = this[SettingsRepository.K.language]?.takeIf { it in LanguageTag.all } ?: d.language,
        maskCodes = this[SettingsRepository.K.mask] ?: d.maskCodes,
        keepHistory = this[SettingsRepository.K.history] ?: d.keepHistory,
        secureReader = this[SettingsRepository.K.secure] ?: d.secureReader,
        clearClipboard = this[SettingsRepository.K.clip] ?: d.clearClipboard,
        alertNewMail = this[SettingsRepository.K.alertMail] ?: d.alertNewMail,
        alertExpiry = this[SettingsRepository.K.alertExpiry] ?: d.alertExpiry,
        backgroundCheck = this[SettingsRepository.K.bgCheck] ?: d.backgroundCheck,
        onboardingDone = this[SettingsRepository.K.onboarding] ?: d.onboardingDone,
        notifPromptAsked = this[SettingsRepository.K.notifAsked] ?: d.notifPromptAsked,
        notificationDetail = this[SettingsRepository.K.detail].toEnumOr(d.notificationDetail),
    )
}
