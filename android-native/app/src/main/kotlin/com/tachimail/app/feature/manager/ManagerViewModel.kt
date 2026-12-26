package com.tachimail.app.feature.manager

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.tachimail.app.data.db.AddressHistoryEntity
import com.tachimail.app.data.db.HistoryDao
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.repo.SessionRepository
import com.tachimail.app.data.repo.SessionRepository.ActivateResult
import com.tachimail.app.domain.session.Phase
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.receiveAsFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

data class ManagerUi(
    val keepHistory: Boolean = true,
    val items: List<AddressHistoryEntity> = emptyList(),
    val current: InboxHandle? = null,
    val phase: Phase = Phase.LOADING,
    val creating: Boolean = false,
    val error: ErrorKind? = null,
    val usedFallback: Boolean = false,
) {
    /** Creating or switching leaves the current address; it can only be reopened if a history row (and its token) remains. */
    val currentWouldBeLost: Boolean
        get() = current != null && (!keepHistory || items.none { it.address == current.address && it.provider == current.provider.name })
}

sealed interface ManagerEvent {
    data class Switched(val address: String) : ManagerEvent
    data class SwitchFailed(val reason: ActivateResult) : ManagerEvent
    data object Forgotten : ManagerEvent
    data object HistoryCleared : ManagerEvent
}

@HiltViewModel
class ManagerViewModel @Inject constructor(
    private val session: SessionRepository,
    dao: HistoryDao,
    settings: SettingsRepository,
) : ViewModel() {
    val ui: StateFlow<ManagerUi> = combine(dao.observeAll(), settings.settings, session.state) { rows, s, st ->
        ManagerUi(s.keepHistory, rows, st.activeInbox, st.phase, st.creating, st.error, st.usedFallback)
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), ManagerUi())

    private val _events = Channel<ManagerEvent>(Channel.BUFFERED)
    val events = _events.receiveAsFlow()

    fun create() = session.createNew()
    fun cancelCreate() = session.cancelCreate()
    fun dismissError() = session.dismiss()

    fun switchTo(e: AddressHistoryEntity) {
        viewModelScope.launch {
            val r = session.activateDetailed(e.address, e.provider)
            _events.send(if (r == ActivateResult.OK) ManagerEvent.Switched(e.address) else ManagerEvent.SwitchFailed(r))
        }
    }

    fun forget(e: AddressHistoryEntity) { viewModelScope.launch { if (session.forgetAddress(e.address, e.provider)) _events.send(ManagerEvent.Forgotten) } }
    fun clearHistory() { viewModelScope.launch { session.clearHistory(); _events.send(ManagerEvent.HistoryCleared) } }
}
