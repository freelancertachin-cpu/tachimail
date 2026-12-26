package com.tachimail.app.push

import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage
import dagger.hilt.EntryPoint
import dagger.hilt.InstallIn
import dagger.hilt.android.EntryPointAccessors
import dagger.hilt.components.SingletonComponent
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch

@EntryPoint
@InstallIn(SingletonComponent::class)
interface PushEntryPoint {
    fun scheduler(): BackgroundScheduler
    fun registration(): PushRegistration
}

/**
 * Receives FCM data messages. Only invoked when this build has a Firebase config AND some backend sends messages;
 * no such backend exists today (see docs/PUSH_BACKEND_REQUIREMENTS.md). A valid wake-up only triggers a normal
 * background check; nothing from the payload is displayed, stored or logged.
 */
class TachiMessagingService : FirebaseMessagingService() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    private fun deps() = EntryPointAccessors.fromApplication(applicationContext, PushEntryPoint::class.java)

    override fun onMessageReceived(message: RemoteMessage) {
        if (!PushWake.isWake(message.data)) return
        deps().scheduler().enqueueWakeCheck(applicationContext)
    }

    override fun onNewToken(token: String) {
        scope.launch { deps().registration().onToken(token) }
    }
}
