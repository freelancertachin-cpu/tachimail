package com.tachimail.app

import android.content.Context
import android.content.res.Configuration
import androidx.compose.runtime.Composable
import androidx.compose.ui.test.assertCountEquals
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.hasText
import androidx.activity.ComponentActivity
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.semantics.getOrNull
import androidx.compose.ui.test.onAllNodesWithText
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.onNodeWithText
import com.google.common.truth.Truth.assertThat
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.tachimail.app.core.designsystem.TachiMailTheme
import com.tachimail.app.data.prefs.ThemeMode
import com.tachimail.app.feature.reader.LinkConfirmDialog
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import java.util.Locale

/** Renders the real link-confirmation dialog on a device image in EN/BN x light/dark and checks the key content is shown. */
@RunWith(AndroidJUnit4::class)
class LinkDialogLayoutTest {
    @get:Rule val rule = createAndroidComposeRule<ComponentActivity>()

    /** Switches the ACTIVITY's resources to [lang] so Compose's stringResource really renders that language. */
    private fun switchLanguage(lang: String): Context {
        rule.activityRule.scenario.onActivity { a ->
            val r = a.resources
            val cfg = Configuration(r.configuration).apply { setLocale(Locale(lang)) }
            @Suppress("DEPRECATION") r.updateConfiguration(cfg, r.displayMetrics)
        }
        var ctx: Context? = null
        rule.activityRule.scenario.onActivity { ctx = it }
        return ctx!!
    }

    @Composable private fun Host(dark: Boolean, content: @Composable () -> Unit) {
        TachiMailTheme(if (dark) ThemeMode.DARK else ThemeMode.LIGHT, content)
    }

    private fun check(lang: String, dark: Boolean) {
        try { checkInner(lang, dark) } catch (e: AssertionError) {
            val dump = rule.onAllNodes(hasText("", substring = true)).fetchSemanticsNodes().joinToString("\n") {
                "${it.config.getOrNull(androidx.compose.ui.semantics.SemanticsProperties.Text)} bounds=${it.boundsInRoot}"
            }
            throw AssertionError(e.message + " [$lang dark=$dark] VISIBLE-TEXT-NODES:\n" + dump, e)
        }
    }

    private fun checkInner(lang: String, dark: Boolean) {
        val ctx = switchLanguage(lang)
        if (lang == "bn") assertThat(ctx.getString(R.string.link_open)).isNotEqualTo("Open") // really Bengali, not an English fallback
        rule.setContent { Host(dark) { LinkConfirmDialog("http://192.168.0.1/verify?t=1", "Verify", onDismiss = {}) } }
        rule.waitForIdle()
        rule.onNodeWithText(ctx.getString(R.string.link_confirm_title)).assertIsDisplayed()
        rule.onAllNodesWithText("192.168.0.1", substring = true).onFirst().assertIsDisplayed() // host row and full URL
        rule.onNodeWithText(ctx.getString(R.string.link_open)).assertIsDisplayed()
        rule.onNodeWithText(ctx.getString(R.string.link_copy)).assertIsDisplayed()
        rule.onNodeWithText(ctx.getString(R.string.common_cancel)).assertIsDisplayed()
        // IP address and plain-http warnings must both be visible for this URL.
        rule.onNodeWithText(ctx.getString(R.string.link_warn_ip)).assertIsDisplayed()
        rule.onNodeWithText(ctx.getString(R.string.link_warn_http)).assertIsDisplayed()
    }

    @Test fun englishLight() = check("en", false)
    @Test fun englishDark() = check("en", true)
    @Test fun bengaliLight() = check("bn", false)
    @Test fun bengaliDark() = check("bn", true)

    @Test fun javascriptLinkIsRefusedNotOpenable() {
        val ctx = switchLanguage("en")
        rule.setContent { Host(false) { LinkConfirmDialog("javascript:alert(1)", "", onDismiss = {}) } }
        rule.waitForIdle()
        rule.onNodeWithText(ctx.getString(R.string.link_blocked)).assertIsDisplayed()
        rule.onAllNodes(hasText(ctx.getString(R.string.link_open))).assertCountEquals(0)
    }
}
