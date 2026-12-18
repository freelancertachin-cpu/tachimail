package com.tachimail.app.push

import com.tachimail.app.BuildConfig
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.put

/**
 * Client for the PROPOSED TachiMail push-backend contract (docs/PUSH_BACKEND_REQUIREMENTS.md, section "Device registration").
 * No such server exists today. This client only ever sends the FCM token plus app version and language: never an email
 * address, provider token or mail content. It is inactive unless BuildConfig.PUSH_BACKEND_URL is set.
 */
class PushBackendClient(private val http: OkHttpClient, private val baseUrl: String) {
    val configured: Boolean get() = baseUrl.isNotBlank()

    /** Returns true on HTTP 2xx. Never throws; failures mean "try again at next token refresh / app start". */
    suspend fun registerDevice(fcmToken: String, appVersion: String, language: String): Boolean {
        if (!configured || fcmToken.isBlank()) return false
        val body = buildJsonObject { put("token", fcmToken); put("platform", "android"); put("appVersion", appVersion); put("language", language) }.toString()
        val req = Request.Builder().url(baseUrl.trimEnd('/') + "/v1/devices").post(body.toRequestBody("application/json".toMediaType())).build()
        return withContext(Dispatchers.IO) { runCatching { http.newCall(req).execute().use { it.isSuccessful } }.getOrDefault(false) }
    }

    companion object {
        fun fromBuildConfig(http: OkHttpClient) = PushBackendClient(http, BuildConfig.PUSH_BACKEND_URL)
    }
}
