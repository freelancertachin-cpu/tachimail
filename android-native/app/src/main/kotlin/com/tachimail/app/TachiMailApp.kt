package com.tachimail.app

import android.app.Application
import com.tachimail.app.push.NotificationChannels
import dagger.hilt.android.HiltAndroidApp

@HiltAndroidApp
class TachiMailApp : Application() {
    override fun onCreate() {
        super.onCreate()
        NotificationChannels.ensure(this)
    }
}
