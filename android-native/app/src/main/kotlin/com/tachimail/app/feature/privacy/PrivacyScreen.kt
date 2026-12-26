package com.tachimail.app.feature.privacy

import androidx.annotation.StringRes
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.TmTopBar

private val sections: List<Pair<Int, Int>> = listOf(
    R.string.privacy_overview_title to R.string.privacy_overview_body,
    R.string.privacy_not_collected_title to R.string.privacy_not_collected_body,
    R.string.privacy_providers_title to R.string.privacy_providers_body,
    R.string.privacy_device_title to R.string.privacy_device_body,
    R.string.privacy_notifications_title to R.string.privacy_notifications_body,
    R.string.privacy_choices_title to R.string.privacy_choices_body,
)

@Composable
fun PrivacyScreen(onBack: () -> Unit) {
    Scaffold(
        topBar = { TmTopBar(stringResource(R.string.privacy_title), onBack) },
        contentWindowInsets = WindowInsets.systemBars,
    ) { pad ->
        Column(Modifier.padding(pad).verticalScroll(rememberScrollState()).padding(horizontal = Space.screenHorizontal)) {
            sections.forEach { (@StringRes t, @StringRes b) ->
                Text(stringResource(t), style = MaterialTheme.typography.titleMedium, modifier = Modifier.semantics { heading() })
                Spacer(Modifier.height(Space.xs))
                Text(stringResource(b), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Spacer(Modifier.height(Space.xl))
            }
        }
    }
}
