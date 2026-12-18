package com.tachimail.app.feature.notifications

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.tachimail.app.data.prefs.AppSettings
import com.tachimail.app.data.prefs.NotificationDetail
import com.tachimail.app.data.prefs.SettingsRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class NotificationSettingsViewModel @Inject constructor(private val repo: SettingsRepository) : ViewModel() {
    val settings: StateFlow<AppSettings> = repo.settings.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), AppSettings())
    fun setAlertNewMail(v: Boolean) = viewModelScope.launch { repo.setAlertNewMail(v) }
    fun setBackgroundCheck(v: Boolean) = viewModelScope.launch { repo.setBackgroundCheck(v) }
    fun setAlertExpiry(v: Boolean) = viewModelScope.launch { repo.setAlertExpiry(v) }
    fun setDetail(v: NotificationDetail) = viewModelScope.launch { repo.setNotificationDetail(v) }
}
