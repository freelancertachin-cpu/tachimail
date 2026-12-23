package com.tachimail.app

import android.content.Context
import android.content.res.Configuration
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.test.assertCountEquals
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.isRoot
import androidx.compose.ui.test.onAllNodes
import androidx.compose.ui.test.onAllNodesWithText
import androidx.compose.ui.test.printToString
import androidx.compose.ui.test.onFirst
import androidx.compose.ui.test.onNodeWithText
import androidx.test.core.app.ApplicationProvider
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
    @get:Rule val rule = createComposeRule()

    private fun localized(lang: String): Context {
        val base = ApplicationProvider.getApplicationContext<Context>()
        val cfg = Configuration(base.resources.configuration).apply { setLocale(Locale(lang)) }
        return base.createConfigurationContext(cfg)
    }

    @Composable private fun Host(ctx: Context, dark: Boolean, content: @Composable () -> Unit) {
        CompositionLocalProvider(LocalContext provides ctx) { TachiMailTheme(if (dark) ThemeMode.DARK else ThemeMode.LIGHT, content) }
    }

    private fun check(lang: String, dark: Boolean) {
        try { checkInner(lang, dark) } catch (e: AssertionError) {
            val n = rule.onAllNodes(isRoot()).fetchSemanticsNodes().size
            val tree = (0 until n).joinToString("\n=====\n") { rule.onAllNodes(isRoot())[it].printToString(30) }
            throw AssertionError(e.message + "\nSEMANTICS ($lang dark=$dark):\n" + tree, e)
        }
    }

    private fun checkInner(lang: String, dark: Boolean) {
        val ctx = localized(lang)
        rule.setContent { Host(ctx, dark) { LinkConfirmDialog("http://192.168.0.1/verify?t=1", "Verify", onDismiss = {}) } }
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
        val ctx = localized("en")
        rule.setContent { Host(ctx, false) { LinkConfirmDialog("javascript:alert(1)", "", onDismiss = {}) } }
        rule.waitForIdle()
        rule.onNodeWithText(ctx.getString(R.string.link_blocked)).assertIsDisplayed()
        rule.onAllNodes(hasText(ctx.getString(R.string.link_open))).assertCountEquals(0)
    }
}
