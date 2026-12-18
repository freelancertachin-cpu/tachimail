package com.tachimail.app.data.repo

import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.map
import javax.inject.Inject
import javax.inject.Singleton

/** Keeps [InsightStore] in step with the active inbox. Runs only while the app is visible (see MainViewModel.poll). */
@Singleton
class CodeInsights @Inject constructor(
    private val session: SessionRepository,
    private val inbox: InboxRepository,
) {
    private val store = InsightStore()
    val insights: StateFlow<Map<String, Insight>> get() = store.insights

    suspend fun run() {
        combine(session.state.map { it.activeInbox }.distinctUntilChanged(), inbox.state.map { it.messages }.distinctUntilChanged()) { ib, msgs -> ib to msgs }
            .collectLatest { (ib, msgs) ->
                if (ib == null) { store.clear(); return@collectLatest }
                val items = msgs.map { SyncItem(it.id, it.summary.fromAddress, it.summary.fromName, it.summary.subject, it.receivedAtMs) }
                store.sync(ib.address, items) { id -> inbox.loadBody(ib, id) }
            }
    }
}
