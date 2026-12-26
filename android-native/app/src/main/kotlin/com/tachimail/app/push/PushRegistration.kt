package com.tachimail.app.push

import android.content.Context
import com.google.firebase.messaging.FirebaseMessaging
import com.tachimail.app.BuildConfig
import com.tachimail.app.core.security.TokenVault
import com.tachimail.app.data.prefs.SettingsRepository
import kotlinx.coroutines.flow.first
import okhttp3.OkHttpClient
import javax.inject.Inject
import javax.inject.Singleton

/** Keeps the FCM token (private, kept in the encrypted vault) and registers it with the backend when one is configured. */
@Singleton
class PushRegistration @Inject constructor(
    private val vault: TokenVault,
    private val http: OkHttpClient,
    private val settings: SettingsRepository,
) {
    private val key = "push|fcm"

    fun storedToken(): String? = vault.get(key)

    suspend fun onToken(token: String) {
        vault.put(key, token)
        registerIfPossible()
    }

    suspend fun registerIfPossible(): Boolean {
        val token = storedToken() ?: return false
        val client = PushBackendClient.fromBuildConfig(http)
        if (!client.configured) return false
        val lang = settings.settings.first().language.ifEmpty { java.util.Locale.getDefault().language }
        return client.registerDevice(token, BuildConfig.VERSION_NAME, lang)
    }

    /** Fetches the current token when Firebase is configured in this build; otherwise does nothing. */
    fun refreshToken(ctx: Context, onDone: (String) -> Unit) {
        if (!BuildConfig.FIREBASE_CONFIGURED) return
        runCatching { FirebaseMessaging.getInstance().token.addOnSuccessListener { t -> if (!t.isNullOrBlank()) onDone(t) } }
    }
}
