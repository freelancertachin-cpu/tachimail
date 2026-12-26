package com.tachimail.app.push

import android.content.Context
import com.google.android.gms.common.ConnectionResult
import com.google.android.gms.common.GoogleApiAvailability
import com.tachimail.app.BuildConfig

/**
 * Honest push capability report. Push is "READY" only when every piece exists:
 * a Firebase config baked into this build, Google Play services on the device, and a
 * TachiMail push backend URL. Nothing here ever pretends push works when it cannot.
 */
enum class PushStatus { NOT_CONFIGURED, NO_PLAY_SERVICES, NO_BACKEND, READY;

    companion object {
        fun compute(firebaseConfigured: Boolean, playServicesAvailable: Boolean, backendUrl: String): PushStatus = when {
            !firebaseConfigured -> NOT_CONFIGURED
            !playServicesAvailable -> NO_PLAY_SERVICES
            backendUrl.isBlank() -> NO_BACKEND
            else -> READY
        }

        fun current(context: Context): PushStatus = compute(
            firebaseConfigured = BuildConfig.FIREBASE_CONFIGURED,
            playServicesAvailable = runCatching {
                GoogleApiAvailability.getInstance().isGooglePlayServicesAvailable(context) == ConnectionResult.SUCCESS
            }.getOrDefault(false),
            backendUrl = BuildConfig.PUSH_BACKEND_URL,
        )
    }
}
