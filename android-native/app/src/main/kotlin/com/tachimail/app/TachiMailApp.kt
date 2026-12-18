package com.tachimail.app

import android.app.Application
import kotlinx.coroutines.launch
import com.tachimail.app.push.NotificationChannels
import dagger.hilt.android.HiltAndroidApp

@HiltAndroidApp
class TachiMailApp : Application() {
    @javax.inject.Inject lateinit var scheduler: com.tachimail.app.push.BackgroundScheduler
    @javax.inject.Inject lateinit var registration: com.tachimail.app.push.PushRegistration

    override fun onCreate() {
        super.onCreate()
        NotificationChannels.ensure(this)
        scheduler.start(this)
        // Retry device registration (no-op unless Firebase AND a backend URL are configured in this build).
        if (BuildConfig.FIREBASE_CONFIGURED && BuildConfig.PUSH_BACKEND_URL.isNotBlank())
            kotlinx.coroutines.CoroutineScope(kotlinx.coroutines.Dispatchers.IO).launch { registration.registerIfPossible() }
    }
}
