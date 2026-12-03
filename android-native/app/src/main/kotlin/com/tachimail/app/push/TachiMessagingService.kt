package com.tachimail.app.push

import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage

/**
 * Receives FCM data messages. Only ever invoked when Firebase is configured AND a backend
 * sends messages; neither exists yet, so in this build the service is inert.
 * Contract (see docs/PUSH_BACKEND_REQUIREMENTS.md): data-only payload, no email content.
 * Handling a wake-up is wired in Stage 3.
 */
class TachiMessagingService : FirebaseMessagingService() {
    override fun onMessageReceived(message: RemoteMessage) {
        // Stage 3: enqueue an expedited fetch; never render payload content as notification text.
    }

    override fun onNewToken(token: String) {
        // Stage 3: re-register with the backend once one exists. Token is never logged.
    }
}
