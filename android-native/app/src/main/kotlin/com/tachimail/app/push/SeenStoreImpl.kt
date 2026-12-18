package com.tachimail.app.push

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import kotlinx.coroutines.flow.first
import javax.inject.Inject
import javax.inject.Singleton

/** Only the most recent inbox is remembered; switching inbox starts a fresh baseline. Values are SHA-256 hex keys. */
@Singleton
class SeenStoreImpl @Inject constructor(private val ds: DataStore<Preferences>) : SeenStore {
    private val kInbox = stringPreferencesKey("bg_seen_inbox")
    private val kIds = stringPreferencesKey("bg_seen_ids")

    override suspend fun get(inboxKey: String): Set<String>? {
        val p = ds.data.first()
        if (p[kInbox] != inboxKey) return null
        return p[kIds].orEmpty().split(',').filter { it.isNotEmpty() }.toSet()
    }

    override suspend fun put(inboxKey: String, messageKeys: Set<String>) {
        ds.edit { it[kInbox] = inboxKey; it[kIds] = messageKeys.joinToString(",") }
    }

    suspend fun clear() { ds.edit { it.remove(kInbox); it.remove(kIds) } }
}
