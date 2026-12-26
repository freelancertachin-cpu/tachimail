package com.tachimail.app.feature.setup

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import android.os.PowerManager
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import com.tachimail.app.push.NotificationChannels
import dagger.hilt.android.qualifiers.ApplicationContext
import javax.inject.Inject

/** Live OS facts for the setup screen. An interface so the view model can be tested without Android. */
interface SystemStatus {
    fun notificationState(rationale: Boolean, askedBefore: Boolean): NotifState
    fun batteryUnrestricted(): Boolean
}

class AndroidSystemStatus @Inject constructor(@ApplicationContext private val ctx: Context) : SystemStatus {
    override fun notificationState(rationale: Boolean, askedBefore: Boolean): NotifState {
        val nm = NotificationManagerCompat.from(ctx)
        val granted = Build.VERSION.SDK_INT < 33 || ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED
        val channelOk = if (Build.VERSION.SDK_INT >= 26) {
            val ch = nm.getNotificationChannel(NotificationChannels.NEW_MAIL)
            ch == null || ch.importance != android.app.NotificationManager.IMPORTANCE_NONE
        } else true
        return NotificationRules.resolve(Build.VERSION.SDK_INT, granted, nm.areNotificationsEnabled(), channelOk, rationale, askedBefore)
    }

    override fun batteryUnrestricted(): Boolean =
        (ctx.getSystemService(Context.POWER_SERVICE) as? PowerManager)?.isIgnoringBatteryOptimizations(ctx.packageName) == true
}
