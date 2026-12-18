package com.tachimail.app

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.tachimail.app.data.prefs.AppSettings
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.repo.InboxRepository
import com.tachimail.app.data.repo.NewMailEvent
import com.tachimail.app.data.repo.SessionRepository
import com.tachimail.app.domain.session.Phase
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.filter
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.map
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

@HiltViewModel
class MainViewModel @Inject constructor(
    settingsRepository: SettingsRepository,
    private val session: SessionRepository,
    private val inbox: InboxRepository,
    private val insights: com.tachimail.app.data.repo.CodeInsights,
    private val seenRecorder: com.tachimail.app.push.ForegroundSeenRecorder,
) : ViewModel() {
    private val settingsFlow: StateFlow<AppSettings?> = settingsRepository.settings
        .stateIn(viewModelScope, SharingStarted.Eagerly, null)

    /** null until settings are read AND the stored session is restored; the splash stays up until then (local only, no network). */
    val settings: StateFlow<AppSettings?> = combine(settingsFlow, session.state) { s, st -> if (st.phase == Phase.LOADING) null else s }
        .stateIn(viewModelScope, SharingStarted.Eagerly, null)

    val unread: StateFlow<Int> = inbox.observeUnread().stateIn(viewModelScope, SharingStarted.Eagerly, 0)
    /** In-app alert only when the user left "alert when new mail arrives" on. */
    val newMail: kotlinx.coroutines.flow.Flow<NewMailEvent> = inbox.newMail.filter { settingsFlow.value?.alertNewMail != false }

    init { viewModelScope.launch { session.restore() } }

    /** Collected while the app is visible (see MainActivity). */
    suspend fun poll() = kotlinx.coroutines.coroutineScope {
        launch { insights.run() }
        launch { seenRecorder.run() }
        inbox.pollWhileActive()
    }
}
