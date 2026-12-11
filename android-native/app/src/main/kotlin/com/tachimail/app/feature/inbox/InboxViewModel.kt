package com.tachimail.app.feature.inbox

import androidx.lifecycle.ViewModel
import com.tachimail.app.data.repo.InboxRepository
import com.tachimail.app.data.repo.InboxState
import com.tachimail.app.data.repo.SessionRepository
import com.tachimail.app.domain.session.SessionState
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.StateFlow
import javax.inject.Inject

@HiltViewModel
class InboxViewModel @Inject constructor(
    session: SessionRepository,
    private val inbox: InboxRepository,
) : ViewModel() {
    val sessionState: StateFlow<SessionState> = session.state
    val inboxState: StateFlow<InboxState> = inbox.state
    fun refresh() = inbox.refreshNow()
}
