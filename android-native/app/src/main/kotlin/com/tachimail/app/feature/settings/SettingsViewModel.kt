package com.tachimail.app.feature.settings

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.tachimail.app.data.prefs.AppSettings
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.prefs.ThemeMode
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class SettingsViewModel @Inject constructor(
    private val repo: SettingsRepository,
    private val session: com.tachimail.app.data.repo.SessionRepository,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = repo.settings.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), AppSettings())

    fun setTheme(v: ThemeMode) = viewModelScope.launch { repo.setThemeMode(v) }
    fun setLanguage(v: String) = viewModelScope.launch { repo.setLanguage(v) }
    fun setMaskCodes(v: Boolean) = viewModelScope.launch { repo.setMaskCodes(v) }
    fun setKeepHistory(v: Boolean) = viewModelScope.launch { repo.setKeepHistory(v) }
    fun setSecureReader(v: Boolean) = viewModelScope.launch { repo.setSecureReader(v) }
    fun setClearClipboard(v: Boolean) = viewModelScope.launch { repo.setClearClipboard(v) }
    fun clearAllData() = viewModelScope.launch { session.clearAll() }
}
