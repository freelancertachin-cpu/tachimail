package com.tachimail.app.feature.about

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import com.tachimail.app.BuildConfig
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.SectionHeader
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.TmTopBar

@Composable
fun AboutScreen(onBack: () -> Unit) {
    val ctx = LocalContext.current
    Scaffold(
        topBar = { TmTopBar(stringResource(R.string.about_title), onBack) },
        contentWindowInsets = WindowInsets.systemBars,
    ) { pad ->
        Column(Modifier.padding(pad).verticalScroll(rememberScrollState()).padding(horizontal = Space.screenHorizontal)) {
            Text(stringResource(R.string.app_name), style = MaterialTheme.typography.headlineMedium)
            Text(
                stringResource(R.string.about_version, BuildConfig.VERSION_NAME),
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            Spacer(Modifier.height(Space.l))
            Text(stringResource(R.string.about_body), style = MaterialTheme.typography.bodyLarge)
            Spacer(Modifier.height(Space.xl))
            Text(stringResource(R.string.about_providers_title), style = MaterialTheme.typography.titleMedium)
            Spacer(Modifier.height(Space.xs))
            Text(stringResource(R.string.about_providers_body), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(Space.xl))
            Text(stringResource(R.string.about_licenses_title), style = MaterialTheme.typography.titleMedium)
            Spacer(Modifier.height(Space.xs))
            Text(stringResource(R.string.about_licenses_body), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(Space.xl))
            OutlinedButton(onClick = {
                runCatching { ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://tachimail.web.app/"))) }
            }) { Text(stringResource(R.string.about_open_website)) }
            Spacer(Modifier.height(Space.xxl))
        }
    }
}
