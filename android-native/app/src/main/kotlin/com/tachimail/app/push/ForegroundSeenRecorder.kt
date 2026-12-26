package com.tachimail.app.push

import com.tachimail.app.data.db.Keys
import com.tachimail.app.data.repo.InboxRepository
import com.tachimail.app.data.repo.SessionRepository
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.map
import javax.inject.Inject
import javax.inject.Singleton

/**
 * While the app is visible, everything the inbox shows counts as "seen", so the background check never re-announces
 * mail the user already had on screen. Also records a brand-new (empty) inbox as a baseline.
 */
@Singleton
class ForegroundSeenRecorder @Inject constructor(
    private val session: SessionRepository,
    private val inbox: InboxRepository,
    private val seen: SeenStoreImpl,
) {
    suspend fun run() {
        combine(session.state.map { it.activeInbox }.distinctUntilChanged(), inbox.state.map { it.messages.map { m -> m.id } }.distinctUntilChanged()) { ib, ids -> ib to ids }
            .collect { (ib, ids) ->
                if (ib == null) return@collect
                val inboxKey = Keys.inboxKey(ib.provider.name, ib.address)
                val add = ids.map { Keys.messageKey(ib.provider.name, ib.address, it) }
                val merged = ((seen.get(inboxKey) ?: emptySet()) + add).let { if (it.size > BackgroundChecker.MAX_SEEN) add.toSet() else it }
                seen.put(inboxKey, merged)
            }
    }
}
