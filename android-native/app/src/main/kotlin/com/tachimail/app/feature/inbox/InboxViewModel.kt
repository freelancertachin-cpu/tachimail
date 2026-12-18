package com.tachimail.app.feature.inbox

import androidx.lifecycle.ViewModel
import com.tachimail.app.data.repo.InboxRepository
import com.tachimail.app.data.repo.InboxState
import com.tachimail.app.data.repo.SessionRepository
import com.tachimail.app.domain.session.SessionState
import dagger.hilt.android.lifecycle.HiltViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import javax.inject.Inject

@HiltViewModel
class InboxViewModel @Inject constructor(
    session: SessionRepository,
    private val inbox: InboxRepository,
    codeInsights: com.tachimail.app.data.repo.CodeInsights,
    settingsRepository: com.tachimail.app.data.prefs.SettingsRepository,
) : ViewModel() {
    val sessionState: StateFlow<SessionState> = session.state
    val inboxState: StateFlow<InboxState> = inbox.state
    val insights: StateFlow<Map<String, com.tachimail.app.data.repo.Insight>> = codeInsights.insights
    val settings: StateFlow<com.tachimail.app.data.prefs.AppSettings> = settingsRepository.settings
        .stateIn(viewModelScope, SharingStarted.Eagerly, com.tachimail.app.data.prefs.AppSettings())
    fun refresh() = inbox.refreshNow()
}
