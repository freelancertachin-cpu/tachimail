package com.tachimail.app.feature.setup

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.tachimail.app.data.prefs.AppSettings
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.prefs.ThemeMode
import com.tachimail.app.data.repo.Connectivity
import com.tachimail.app.data.repo.SessionRepository
import com.tachimail.app.domain.session.SessionState
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import javax.inject.Inject

data class OsStatus(val notif: NotifState = NotifState.CAN_ASK, val batteryUnrestricted: Boolean = false, val online: Boolean = true)

@HiltViewModel
class SetupViewModel @Inject constructor(
    private val repo: SettingsRepository,
    private val session: SessionRepository,
    private val system: SystemStatus,
    private val connectivity: Connectivity,
) : ViewModel() {
    val settings: StateFlow<AppSettings> = repo.settings.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), AppSettings())
    val sessionState: StateFlow<SessionState> = session.state
    private val _os = MutableStateFlow(OsStatus())
    val os: StateFlow<OsStatus> = _os

    /** Called on every resume and after each permission result: Android is the source of truth. */
    fun refresh(rationale: Boolean) {
        viewModelScope.launch {
            val asked = settings.value.notifPromptAsked || repo.current().notifPromptAsked
            _os.update { OsStatus(system.notificationState(rationale, asked), system.batteryUnrestricted(), connectivity.isOnline()) }
        }
    }

    fun onPromptResult(rationale: Boolean) {
        viewModelScope.launch { repo.setNotifPromptAsked(true); refresh(rationale) }
    }

    fun createFirst() = session.createNew()
    fun setBackground(v: Boolean) = viewModelScope.launch { repo.setBackgroundCheck(v); if (v) repo.setAlertNewMail(true) }
    fun setTheme(v: ThemeMode) = viewModelScope.launch { repo.setThemeMode(v) }
    fun setLanguage(v: String) = viewModelScope.launch { repo.setLanguage(v) }
    fun complete(then: () -> Unit) { viewModelScope.launch { repo.setOnboardingDone(true); then() } }
}
