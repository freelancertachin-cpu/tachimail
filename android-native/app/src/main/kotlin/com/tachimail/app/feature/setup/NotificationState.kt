package com.tachimail.app.feature.setup

/** What the Notifications card should offer. Derived from live Android state every time; never stored. */
enum class NotifState { GRANTED, CHANNEL_DISABLED, CAN_ASK, SETTINGS_NEEDED }

object NotificationRules {
    /**
     * @param sdk Build.VERSION.SDK_INT
     * @param permissionGranted POST_NOTIFICATIONS granted (only meaningful on API 33+)
     * @param appEnabled NotificationManagerCompat.areNotificationsEnabled()
     * @param channelEnabled the new-mail channel exists and is not blocked (true when channels do not exist, API < 26)
     * @param rationale shouldShowRequestPermissionRationale(POST_NOTIFICATIONS)
     * @param askedBefore we have already shown the system prompt once
     */
    fun resolve(sdk: Int, permissionGranted: Boolean, appEnabled: Boolean, channelEnabled: Boolean, rationale: Boolean, askedBefore: Boolean): NotifState {
        if (sdk < 33) {
            // No runtime prompt exists: the only switch is in system settings.
            return when {
                !appEnabled -> NotifState.SETTINGS_NEEDED
                !channelEnabled -> NotifState.CHANNEL_DISABLED
                else -> NotifState.GRANTED
            }
        }
        if (permissionGranted) {
            return when {
                !appEnabled -> NotifState.SETTINGS_NEEDED
                !channelEnabled -> NotifState.CHANNEL_DISABLED
                else -> NotifState.GRANTED
            }
        }
        // Denied. After a "don't ask again" (or two denials) Android no longer shows the dialog: only settings can help.
        return if (!askedBefore || rationale) NotifState.CAN_ASK else NotifState.SETTINGS_NEEDED
    }
}
