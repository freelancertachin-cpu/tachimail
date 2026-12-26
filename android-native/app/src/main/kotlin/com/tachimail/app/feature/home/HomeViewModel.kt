package com.tachimail.app.feature.home

import androidx.lifecycle.ViewModel
import com.tachimail.app.data.repo.InboxRepository
import com.tachimail.app.data.repo.InboxState
import com.tachimail.app.data.repo.SessionRepository
import com.tachimail.app.domain.session.SessionState
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.StateFlow
import javax.inject.Inject

@HiltViewModel
class HomeViewModel @Inject constructor(
    private val session: SessionRepository,
    inbox: InboxRepository,
) : ViewModel() {
    val sessionState: StateFlow<SessionState> = session.state
    val inboxState: StateFlow<InboxState> = inbox.state

    fun createNew() = session.createNew()
    fun cancelCreate() = session.cancelCreate()
    fun dismiss() = session.dismiss()
}
