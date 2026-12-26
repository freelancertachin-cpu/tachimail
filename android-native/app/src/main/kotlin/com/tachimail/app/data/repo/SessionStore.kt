package com.tachimail.app.data.repo

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.longPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import com.tachimail.app.core.security.TokenVault
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ProviderId
import kotlinx.coroutines.flow.first
import javax.inject.Inject
import javax.inject.Singleton

/** Persists the *current* inbox so it survives process death. The token lives only in the TokenVault. */
@Singleton
class SessionStore @Inject constructor(private val ds: DataStore<Preferences>, private val vault: TokenVault) {
    private object K {
        val address = stringPreferencesKey("sess_address")
        val provider = stringPreferencesKey("sess_provider")
        val expires = longPreferencesKey("sess_expires")
        val assumed = booleanPreferencesKey("sess_assumed")
        val fallback = booleanPreferencesKey("sess_fallback")
    }

    data class Stored(val inbox: InboxHandle, val usedFallback: Boolean)

    suspend fun save(inbox: InboxHandle, usedFallback: Boolean) {
        inbox.token?.let { vault.put(TokenVault.keyFor(inbox.provider.name, inbox.address), it) }
        ds.edit {
            it[K.address] = inbox.address; it[K.provider] = inbox.provider.name
            it[K.expires] = inbox.expiresAtMs; it[K.assumed] = inbox.expiryAssumed; it[K.fallback] = usedFallback
        }
    }

    /** Null if nothing stored, or if a token-bearing provider's token can no longer be read. */
    suspend fun load(): Stored? {
        val p = ds.data.first()
        val address = p[K.address] ?: return null
        val provider = ProviderId.fromName(p[K.provider]) ?: return null
        val token = vault.get(TokenVault.keyFor(provider.name, address))
        if (provider != ProviderId.NENZ && token == null) return null
        return Stored(InboxHandle(provider, address, token, p[K.expires] ?: 0L, p[K.assumed] ?: true), p[K.fallback] ?: false)
    }

    suspend fun clearCurrent() {
        ds.edit { it.remove(K.address); it.remove(K.provider); it.remove(K.expires); it.remove(K.assumed); it.remove(K.fallback) }
    }
}
