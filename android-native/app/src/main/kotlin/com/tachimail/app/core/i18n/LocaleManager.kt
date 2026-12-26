package com.tachimail.app.core.i18n

import androidx.appcompat.app.AppCompatDelegate
import androidx.core.os.LocaleListCompat
import com.tachimail.app.data.prefs.LanguageTag

/** Per-app language via AppCompat (works on API 23+; uses the system picker on 33+). */
object LocaleManager {
    fun apply(tag: String) {
        val list = if (tag == LanguageTag.SYSTEM) LocaleListCompat.getEmptyLocaleList()
        else LocaleListCompat.forLanguageTags(tag)
        AppCompatDelegate.setApplicationLocales(list)
    }

    /** The tag currently applied by AppCompat ("" = system). */
    fun current(): String {
        val l = AppCompatDelegate.getApplicationLocales()
        return if (l.isEmpty) LanguageTag.SYSTEM else l[0]?.language ?: LanguageTag.SYSTEM
    }
}
