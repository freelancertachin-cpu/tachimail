package com.tachimail.app.feature.notifications

import android.Manifest
import android.content.Intent
import android.os.Build
import android.provider.Settings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.core.app.NotificationManagerCompat
import androidx.lifecycle.compose.LifecycleResumeEffect
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.BannerKind
import com.tachimail.app.core.designsystem.ChoiceGroup
import com.tachimail.app.core.designsystem.SwitchRow
import com.tachimail.app.data.prefs.NotificationDetail
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.StatusBanner
import com.tachimail.app.core.designsystem.TmTopBar
import com.tachimail.app.push.PushStatus

@Composable
fun NotificationSettingsScreen(onBack: () -> Unit, vm: NotificationSettingsViewModel = androidx.hilt.navigation.compose.hiltViewModel()) {
    val st by vm.settings.collectAsState()
    val ctx = LocalContext.current
    // Re-evaluated on every resume (the user may change system settings and come back).
    var tick by remember { mutableIntStateOf(0) }
    LifecycleResumeEffect(Unit) { tick++; onPauseOrDispose { } }
    val allowed = remember(tick) { NotificationManagerCompat.from(ctx).areNotificationsEnabled() }
    val push = remember(tick) { PushStatus.current(ctx) }

    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { tick++ }

    Scaffold(
        topBar = { TmTopBar(stringResource(R.string.notif_title), onBack) },
        contentWindowInsets = WindowInsets.systemBars,
    ) { pad ->
        Column(Modifier.padding(pad).verticalScroll(rememberScrollState()).padding(horizontal = Space.screenHorizontal)) {
            Text(stringResource(R.string.notif_permission_title), style = MaterialTheme.typography.titleMedium)
            Spacer(Modifier.height(Space.s))
            StatusBanner(
                text = stringResource(if (allowed) R.string.notif_permission_granted else R.string.notif_permission_denied),
                kind = if (allowed) BannerKind.SUCCESS else BannerKind.WARNING,
            )
            if (!allowed) {
                Spacer(Modifier.height(Space.m))
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    Button(onClick = { launcher.launch(Manifest.permission.POST_NOTIFICATIONS) }) {
                        Text(stringResource(R.string.notif_permission_grant))
                    }
                    Spacer(Modifier.height(Space.s))
                }
                OutlinedButton(onClick = {
                    val i = Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, ctx.packageName)
                    runCatching { ctx.startActivity(i) }
                }) { Text(stringResource(R.string.notif_open_system_settings)) }
            }

            Spacer(Modifier.height(Space.xl))
            Text(stringResource(R.string.notif_local_title), style = MaterialTheme.typography.titleMedium)
            Spacer(Modifier.height(Space.xs))
            Text(stringResource(R.string.notif_local_body), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            SwitchRow(stringResource(R.string.notif_new_mail_alert), null, st.alertNewMail, vm::setAlertNewMail)
            SwitchRow(
                stringResource(R.string.notif_bg_check), stringResource(R.string.notif_bg_check_desc),
                st.backgroundCheck && st.alertNewMail, vm::setBackgroundCheck, enabled = st.alertNewMail,
            )
            if (st.backgroundCheck && st.alertNewMail && !allowed) {
                StatusBanner(stringResource(R.string.notif_bg_needs_permission), BannerKind.WARNING)
            }
            SwitchRow(stringResource(R.string.notif_expiry_alert), stringResource(R.string.notif_expiry_alert_desc), st.alertExpiry, vm::setAlertExpiry)
            Spacer(Modifier.height(Space.m))
            Text(stringResource(R.string.notif_detail_title), style = MaterialTheme.typography.titleSmall)
            Spacer(Modifier.height(Space.xs))
            ChoiceGroup(
                listOf(
                    NotificationDetail.MINIMAL to stringResource(R.string.notif_detail_minimal),
                    NotificationDetail.SENDER to stringResource(R.string.notif_detail_sender),
                    NotificationDetail.SUBJECT to stringResource(R.string.notif_detail_subject),
                ),
                st.notificationDetail, vm::setDetail,
            )
            Text(stringResource(R.string.notif_detail_note), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)

            Spacer(Modifier.height(Space.xl))
            Text(stringResource(R.string.notif_status_title), style = MaterialTheme.typography.titleMedium)
            Spacer(Modifier.height(Space.s))
            StatusBanner(
                text = stringResource(
                    when (push) {
                        PushStatus.NOT_CONFIGURED -> R.string.notif_status_not_configured
                        PushStatus.NO_PLAY_SERVICES -> R.string.notif_status_no_gms
                        PushStatus.NO_BACKEND -> R.string.notif_status_no_backend
                        PushStatus.READY -> R.string.notif_status_ready
                    }
                ),
                kind = if (push == PushStatus.READY) BannerKind.SUCCESS else BannerKind.INFO,
            )

            Spacer(Modifier.height(Space.xl))
            Text(stringResource(R.string.notif_limits_title), style = MaterialTheme.typography.titleMedium)
            Spacer(Modifier.height(Space.xs))
            Text(
                stringResource(R.string.notif_limits_body),
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
            )
            Spacer(Modifier.height(Space.xxl))
        }
    }
}
