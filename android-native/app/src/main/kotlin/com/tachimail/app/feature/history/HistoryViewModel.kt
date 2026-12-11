package com.tachimail.app.feature.history

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.tachimail.app.data.db.AddressHistoryEntity
import com.tachimail.app.data.db.HistoryDao
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.repo.SessionRepository
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import javax.inject.Inject

data class HistoryUi(val enabled: Boolean = true, val items: List<AddressHistoryEntity> = emptyList(), val currentAddress: String? = null)

@HiltViewModel
class HistoryViewModel @Inject constructor(
    private val session: SessionRepository,
    dao: HistoryDao,
    settings: SettingsRepository,
) : ViewModel() {
    val ui: StateFlow<HistoryUi> = combine(dao.observeAll(), settings.settings, session.state) { rows, s, st ->
        HistoryUi(s.keepHistory, rows, st.activeInbox?.address)
    }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), HistoryUi())

    fun open(e: AddressHistoryEntity, onOpened: () -> Unit) {
        viewModelScope.launch { if (session.activate(e.address, e.provider)) onOpened() }
    }

    fun clear() { viewModelScope.launch { session.clearHistory() } }
}
