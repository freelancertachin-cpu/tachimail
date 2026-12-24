package com.tachimail.app.feature.setup

import android.Manifest
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalLifecycleOwner
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import com.tachimail.app.R
import com.tachimail.app.core.util.findActivity
import com.tachimail.app.core.designsystem.ChoiceGroup
import com.tachimail.app.core.designsystem.SectionHeader
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.TmCard
import com.tachimail.app.core.designsystem.TmTopBar
import com.tachimail.app.core.motion.LocalMotion
import com.tachimail.app.core.motion.Motion
import com.tachimail.app.core.motion.StaggerItem
import com.tachimail.app.data.prefs.LanguageTag
import com.tachimail.app.data.prefs.ThemeMode
import com.tachimail.app.domain.session.Phase

private fun notifRationale(ctx: Context): Boolean =
    Build.VERSION.SDK_INT >= 33 && ctx.findActivity()?.shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS) == true

/** Opens [primary]; if no activity handles it (OEM differences) falls back to this app's details page. Never throws. */
internal fun openSettingsSafely(ctx: Context, primary: Intent) {
    val flags = if (ctx is Activity) 0 else Intent.FLAG_ACTIVITY_NEW_TASK
    try { ctx.startActivity(primary.addFlags(flags)) } catch (_: ActivityNotFoundException) {
        try { ctx.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:${ctx.packageName}")).addFlags(flags)) } catch (_: Exception) { }
    } catch (_: SecurityException) { }
}

internal fun notificationSettingsIntent(ctx: Context, channel: Boolean): Intent =
    if (Build.VERSION.SDK_INT >= 26) {
        if (channel) Intent(Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, ctx.packageName).putExtra(Settings.EXTRA_CHANNEL_ID, com.tachimail.app.push.NotificationChannels.NEW_MAIL)
        else Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, ctx.packageName)
    } else Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:${ctx.packageName}"))

@Composable
fun SetupScreen(
    firstRun: Boolean,
    onContinue: () -> Unit,
    onBack: () -> Unit,
    onOpenInbox: () -> Unit,
    onOpenManager: () -> Unit,
    onOpenHistory: () -> Unit,
    onOpenPrivacy: () -> Unit,
    onOpenNotifications: () -> Unit,
    vm: SetupViewModel = hiltViewModel(),
) {
    val ctx = LocalContext.current
    val s by vm.settings.collectAsState()
    val os by vm.os.collectAsState()
    val session by vm.sessionState.collectAsState()
    val motion = LocalMotion.current

    // Live state: re-read on every resume (the user may have toggled things in system settings).
    val lifecycle = LocalLifecycleOwner.current.lifecycle
    DisposableEffect(lifecycle) {
        val o = LifecycleEventObserver { _, e -> if (e == Lifecycle.Event.ON_RESUME) vm.refresh(notifRationale(ctx)) }
        lifecycle.addObserver(o)
        onDispose { lifecycle.removeObserver(o) }
    }
    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { vm.onPromptResult(notifRationale(ctx)) }

    var introDone by rememberSaveable { mutableStateOf(!firstRun) }
    var slot by remember { mutableStateOf<Pair<Offset, Float>?>(null) }
    if (motion.reduced && !introDone) introDone = true

    Box(Modifier.fillMaxSize()) {
        Scaffold(topBar = { if (!firstRun) TmTopBar(stringResource(R.string.setup_title), onBack = onBack) }, contentWindowInsets = WindowInsets.systemBars) { pad ->
            Column(Modifier.padding(pad).verticalScroll(rememberScrollState())) {
                if (firstRun) {
                    Row(Modifier.padding(horizontal = Space.screenHorizontal, vertical = Space.l), verticalAlignment = Alignment.CenterVertically) {
                        Image(
                            painterResource(R.drawable.tm_logo), null,
                            Modifier.size(48.dp)
                                .onGloballyPositioned { c -> slot = c.positionInRoot() to c.size.width.toFloat() }
                                .graphicsLayer { alpha = if (introDone) 1f else 0f },
                        )
                        Spacer(Modifier.width(Space.m))
                        Column {
                            Text(stringResource(R.string.setup_title), style = MaterialTheme.typography.headlineSmall)
                            Text(stringResource(R.string.setup_subtitle), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                    }
                }

                SectionHeader(stringResource(R.string.setup_group_app))
                var i = 0
                // 1. First / current temporary email
                StaggerItem(i++) {
                    val active = session.activeInbox
                    SetupCard(
                        title = stringResource(R.string.setup_card_first_title),
                        body = active?.address ?: stringResource(R.string.setup_card_first_body),
                        status = if (active != null) stringResource(R.string.setup_status_ready) else null, statusGood = true,
                    ) {
                        when {
                            active != null -> OutlinedButton(onClick = onOpenInbox) { Text(stringResource(R.string.setup_action_open_inbox)) }
                            session.creating || session.phase == Phase.LOADING -> Text(stringResource(R.string.setup_creating), style = MaterialTheme.typography.bodyMedium)
                            else -> Button(onClick = vm::createFirst) { Text(stringResource(R.string.setup_action_create)) }
                        }
                    }
                }
                StaggerItem(i++) {
                    SetupCard(stringResource(R.string.setup_card_manager_title), stringResource(R.string.setup_card_manager_body)) {
                        OutlinedButton(onClick = onOpenManager) { Text(stringResource(R.string.setup_action_open)) }
                    }
                }
                StaggerItem(i++) {
                    SetupCard(stringResource(R.string.setup_card_history_title), stringResource(R.string.setup_card_history_body)) {
                        OutlinedButton(onClick = onOpenHistory) { Text(stringResource(R.string.setup_action_open)) }
                    }
                }
                StaggerItem(i++) {
                    SetupCard(stringResource(R.string.settings_language), null) {
                        ChoiceGroup(
                            listOf(LanguageTag.SYSTEM to stringResource(R.string.lang_system), LanguageTag.EN to stringResource(R.string.lang_en), LanguageTag.BN to stringResource(R.string.lang_bn)),
                            s.language, vm::setLanguage,
                        )
                    }
                }
                StaggerItem(i++) {
                    SetupCard(stringResource(R.string.settings_theme), null) {
                        ChoiceGroup(
                            listOf(ThemeMode.SYSTEM to stringResource(R.string.theme_system), ThemeMode.LIGHT to stringResource(R.string.theme_light), ThemeMode.DARK to stringResource(R.string.theme_dark)),
                            s.themeMode, vm::setTheme,
                        )
                    }
                }
                StaggerItem(i++) {
                    SetupCard(stringResource(R.string.setup_card_privacy_title), stringResource(R.string.setup_card_privacy_body)) {
                        OutlinedButton(onClick = onOpenPrivacy) { Text(stringResource(R.string.setup_action_open)) }
                    }
                }
                StaggerItem(i++) {
                    SetupCard(stringResource(R.string.setup_card_notifprefs_title), stringResource(R.string.setup_card_notifprefs_body)) {
                        OutlinedButton(onClick = onOpenNotifications) { Text(stringResource(R.string.setup_action_open)) }
                    }
                }

                SectionHeader(stringResource(R.string.setup_group_perm))
                Text(
                    stringResource(R.string.setup_group_perm_intro), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = Space.screenHorizontal, vertical = Space.xs),
                )
                // Notifications
                StaggerItem(i++) {
                    val (statusText, good) = when (os.notif) {
                        NotifState.GRANTED -> stringResource(R.string.setup_status_enabled) to true
                        NotifState.CHANNEL_DISABLED -> stringResource(R.string.setup_status_channel_off) to false
                        NotifState.CAN_ASK -> stringResource(R.string.setup_status_off) to false
                        NotifState.SETTINGS_NEEDED -> stringResource(R.string.setup_status_blocked) to false
                    }
                    SetupCard(stringResource(R.string.setup_perm_notif_title), stringResource(R.string.setup_perm_notif_body), statusText, good) {
                        when (os.notif) {
                            NotifState.GRANTED -> Unit
                            NotifState.CAN_ASK -> Button(onClick = { launcher.launch(Manifest.permission.POST_NOTIFICATIONS) }) { Text(stringResource(R.string.setup_action_enable)) }
                            NotifState.CHANNEL_DISABLED -> Button(onClick = { openSettingsSafely(ctx, notificationSettingsIntent(ctx, channel = true)) }) { Text(stringResource(R.string.setup_action_open_settings)) }
                            NotifState.SETTINGS_NEEDED -> Button(onClick = { openSettingsSafely(ctx, notificationSettingsIntent(ctx, channel = false)) }) { Text(stringResource(R.string.setup_action_open_settings)) }
                        }
                    }
                }
                // Background checking (a preference, not a permission)
                StaggerItem(i++) {
                    val needsNotif = os.notif != NotifState.GRANTED
                    SetupCard(
                        stringResource(R.string.setup_bg_title), stringResource(R.string.setup_bg_body),
                        if (s.backgroundCheck) stringResource(R.string.setup_status_on) else stringResource(R.string.setup_status_off), s.backgroundCheck && !needsNotif,
                    ) {
                        com.tachimail.app.core.designsystem.SwitchRow(stringResource(R.string.setup_bg_switch), null, s.backgroundCheck, vm::setBackground)
                        AnimatedVisibility(s.backgroundCheck && needsNotif, enter = motion.fadeOnly(), exit = fadeOut(motion.spec(Motion.Short))) {
                            Text(stringResource(R.string.setup_bg_needs_notif), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.error, modifier = Modifier.padding(horizontal = Space.l))
                        }
                    }
                }
                // Battery guidance (optional, never forced)
                StaggerItem(i++) {
                    var learn by rememberSaveable { mutableStateOf(false) }
                    SetupCard(
                        stringResource(R.string.setup_batt_title), stringResource(R.string.setup_batt_body),
                        if (os.batteryUnrestricted) stringResource(R.string.setup_status_unrestricted) else stringResource(R.string.setup_status_optional), os.batteryUnrestricted,
                    ) {
                        AnimatedVisibility(learn, enter = motion.enter(), exit = motion.collapse()) {
                            Text(stringResource(R.string.setup_batt_learn), style = MaterialTheme.typography.bodyMedium, modifier = Modifier.padding(bottom = Space.s))
                        }
                        Row(horizontalArrangement = Arrangement.spacedBy(Space.s)) {
                            if (!learn) TextButton(onClick = { learn = true }) { Text(stringResource(R.string.setup_action_learn_more)) }
                            else OutlinedButton(onClick = { openSettingsSafely(ctx, Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)) }) { Text(stringResource(R.string.setup_action_battery_settings)) }
                        }
                    }
                }
                // Internet
                StaggerItem(i++) {
                    SetupCard(
                        stringResource(R.string.setup_net_title), stringResource(if (os.online) R.string.setup_net_online else R.string.setup_net_offline),
                        stringResource(R.string.setup_status_automatic), true,
                    ) { }
                }

                Spacer(Modifier.height(Space.l))
                if (firstRun) {
                    Button(
                        onClick = { vm.complete(onContinue) },
                        modifier = Modifier.fillMaxWidth().padding(horizontal = Space.l).height(52.dp),
                    ) { Text(stringResource(R.string.setup_continue)) }
                    Text(
                        stringResource(R.string.setup_skip_hint), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.padding(horizontal = Space.screenHorizontal, vertical = Space.s),
                    )
                }
                Spacer(Modifier.height(Space.xxl).navigationBarsPadding())
            }
        }
        if (!introDone) LogoIntro(slot) { introDone = true }
    }
}

private fun Modifier.height(52.dp) = this.height(52.dp)

@Composable
private fun SetupCard(title: String, body: String?, status: String? = null, statusGood: Boolean = false, content: @Composable () -> Unit) {
    val motion = LocalMotion.current
    TmCard(Modifier.padding(vertical = Space.xs)) {
        Column(Modifier.fillMaxWidth().padding(vertical = Space.m, horizontal = Space.l)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(title, style = MaterialTheme.typography.titleMedium, modifier = Modifier.weight(1f))
                if (status != null) {
                    // The status label cross-fades when Android's real state changes.
                    AnimatedContent(status, transitionSpec = { motion.fadeOnly() togetherWith fadeOut(motion.spec(Motion.Short)) }, label = "status") { t ->
                        Text(
                            t, style = MaterialTheme.typography.labelLarge,
                            color = if (statusGood) com.tachimail.app.core.designsystem.TmTheme.colors.success else MaterialTheme.colorScheme.onSurfaceVariant,
                        )
                    }
                }
            }
            if (body != null) Text(body, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant, modifier = Modifier.padding(top = Space.xs))
        }
        Column(Modifier.fillMaxWidth().padding(start = Space.l, end = Space.l, bottom = Space.m)) { content() }
    }
}

/** Official logo: scales/fades in at screen centre, holds briefly, then travels into the header logo slot while the backdrop fades. */
@Composable
private fun LogoIntro(slot: Pair<Offset, Float>?, onFinished: () -> Unit) {
    val density = LocalDensity.current
    var root by remember { mutableStateOf(IntSize.Zero) }
    val appear = remember { Animatable(0f) }
    val travel = remember { Animatable(0f) }
    val logoPx = with(density) { 120.dp.toPx() }
    LaunchedEffect(slot != null) {
        if (slot == null) return@LaunchedEffect
        appear.animateTo(1f, tween(Motion.Long, easing = Motion.Standard))
        kotlinx.coroutines.delay(220)
        travel.animateTo(1f, tween(Motion.Long + 100, easing = Motion.Standard))
        onFinished()
    }
    val bg = MaterialTheme.colorScheme.background
    Box(
        Modifier.fillMaxSize().onSizeChanged { root = it }
            .graphicsLayer { alpha = 1f }
            .background(bg.copy(alpha = 1f - travel.value)),
        contentAlignment = Alignment.Center,
    ) {
        val t = travel.value
        val target = slot
        val dx = if (target != null) (target.first.x + target.second / 2f) - root.width / 2f else 0f
        val dy = if (target != null) (target.first.y + target.second / 2f) - root.height / 2f else 0f
        val endScale = if (target != null) target.second / logoPx else 1f
        Image(
            painterResource(R.drawable.tm_logo), stringResource(R.string.app_name),
            Modifier.size(120.dp).graphicsLayer {
                val base = 0.7f + 0.3f * appear.value
                val sc = base + (endScale - base) * t
                scaleX = sc; scaleY = sc
                translationX = dx * t; translationY = dy * t
                alpha = appear.value
            },
        )
    }
}
