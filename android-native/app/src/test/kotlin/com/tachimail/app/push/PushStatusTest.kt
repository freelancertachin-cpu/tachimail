package com.tachimail.app.push

import com.google.common.truth.Truth.assertThat
import org.junit.Test

class PushStatusTest {
    @Test fun notConfiguredWinsOverEverything() {
        assertThat(PushStatus.compute(false, true, "https://x")).isEqualTo(PushStatus.NOT_CONFIGURED)
    }
    @Test fun missingPlayServices() {
        assertThat(PushStatus.compute(true, false, "https://x")).isEqualTo(PushStatus.NO_PLAY_SERVICES)
    }
    @Test fun missingBackend() {
        assertThat(PushStatus.compute(true, true, "")).isEqualTo(PushStatus.NO_BACKEND)
        assertThat(PushStatus.compute(true, true, "   ")).isEqualTo(PushStatus.NO_BACKEND)
    }
    @Test fun readyOnlyWhenAllPresent() {
        assertThat(PushStatus.compute(true, true, "https://push.example")).isEqualTo(PushStatus.READY)
    }
}
