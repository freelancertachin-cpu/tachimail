package com.tachimail.app.data

import androidx.datastore.preferences.core.mutablePreferencesOf
import androidx.datastore.preferences.core.stringPreferencesKey
import com.google.common.truth.Truth.assertThat
import com.tachimail.app.data.prefs.AppSettings
import com.tachimail.app.data.prefs.NotificationDetail
import com.tachimail.app.data.prefs.ThemeMode
import com.tachimail.app.data.prefs.toSettings
import org.junit.Test

class SettingsMappingTest {
    @Test fun emptyPreferencesGiveDefaults() {
        assertThat(mutablePreferencesOf().toSettings()).isEqualTo(AppSettings())
    }
    @Test fun defaultsMatchOwnerDecisions() {
        val d = AppSettings()
        assertThat(d.keepHistory).isTrue()          // owner: keep recent addresses and read history
        assertThat(d.themeMode).isEqualTo(ThemeMode.SYSTEM)
        assertThat(d.backgroundCheck).isFalse()     // periodic background network use is opt-in
        assertThat(d.notificationDetail).isEqualTo(NotificationDetail.MINIMAL) // most private
    }
    @Test fun corruptValuesFallBackToDefaults() {
        val p = mutablePreferencesOf(
            stringPreferencesKey("theme_mode") to "PURPLE",
            stringPreferencesKey("language") to "xx",
            stringPreferencesKey("notification_detail") to "everything",
        )
        val s = p.toSettings()
        assertThat(s.themeMode).isEqualTo(ThemeMode.SYSTEM)
        assertThat(s.language).isEqualTo("")
        assertThat(s.notificationDetail).isEqualTo(NotificationDetail.MINIMAL)
    }
    @Test fun validValuesRoundTrip() {
        val p = mutablePreferencesOf(
            stringPreferencesKey("theme_mode") to "DARK",
            stringPreferencesKey("language") to "bn",
        )
        val s = p.toSettings()
        assertThat(s.themeMode).isEqualTo(ThemeMode.DARK)
        assertThat(s.language).isEqualTo("bn")
    }
}
