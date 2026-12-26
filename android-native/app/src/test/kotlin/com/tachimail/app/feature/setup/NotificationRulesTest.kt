package com.tachimail.app.feature.setup

import org.junit.Test
import org.junit.Assert.assertEquals

class NotificationRulesTest {
    private fun r(sdk: Int, perm: Boolean = false, app: Boolean = true, chan: Boolean = true, rat: Boolean = false, asked: Boolean = false) =
        NotificationRules.resolve(sdk, perm, app, chan, rat, asked)

    // API 32 and below: no runtime prompt exists
    @Test fun api32_enabled() = assertEquals(NotifState.GRANTED, r(32))
    @Test fun api32_appDisabled_needsSettings_neverCanAsk() = assertEquals(NotifState.SETTINGS_NEEDED, r(32, app = false))
    @Test fun api32_channelOff() = assertEquals(NotifState.CHANNEL_DISABLED, r(32, chan = false))
    @Test fun api23_enabled() = assertEquals(NotifState.GRANTED, r(23))
    @Test fun api23_disabled() = assertEquals(NotifState.SETTINGS_NEEDED, r(23, app = false))

    // API 33+
    @Test fun api33_granted() = assertEquals(NotifState.GRANTED, r(33, perm = true))
    @Test fun api34_grantedButChannelDisabled() = assertEquals(NotifState.CHANNEL_DISABLED, r(34, perm = true, chan = false))
    @Test fun api34_grantedButAppSwitchOff() = assertEquals(NotifState.SETTINGS_NEEDED, r(34, perm = true, app = false))
    @Test fun api33_neverAsked_canAsk() = assertEquals(NotifState.CAN_ASK, r(33, asked = false))
    @Test fun api33_deniedOnce_withRationale_canAskAgain() = assertEquals(NotifState.CAN_ASK, r(33, asked = true, rat = true))
    @Test fun api33_deniedPermanently_needsSettings() = assertEquals(NotifState.SETTINGS_NEEDED, r(35, asked = true, rat = false))
    @Test fun api35_neverAsked_canAsk() = assertEquals(NotifState.CAN_ASK, r(35))
    @Test fun revokedInSettingsAfterGrant_isNotStale() = assertEquals(NotifState.SETTINGS_NEEDED, r(34, perm = false, asked = true))
}
