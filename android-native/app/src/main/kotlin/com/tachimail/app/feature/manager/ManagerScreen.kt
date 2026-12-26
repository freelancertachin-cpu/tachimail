package com.tachimail.app.feature.manager

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateContentSize
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ContentCopy
import androidx.compose.material.icons.filled.DeleteOutline
import androidx.compose.material.icons.filled.DeleteSweep
import androidx.compose.material.icons.filled.Inbox
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.AssistChip
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.BannerKind
import com.tachimail.app.core.designsystem.ConfirmDialog
import com.tachimail.app.core.designsystem.SectionHeader
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.StatusBanner
import com.tachimail.app.core.designsystem.TmCard
import com.tachimail.app.core.designsystem.TmTopBar
import com.tachimail.app.core.designsystem.message
import com.tachimail.app.core.designsystem.rememberNow
import com.tachimail.app.core.motion.LocalMotion
import com.tachimail.app.core.motion.Motion
import com.tachimail.app.core.util.Platform
import com.tachimail.app.data.db.AddressHistoryEntity
import com.tachimail.app.data.provider.ProviderId
import com.tachimail.app.data.repo.SessionRepository.ActivateResult
import com.tachimail.app.domain.session.ExpiryPolicy

private sealed interface Pending {
    data object Create : Pending
    data class Switch(val e: AddressHistoryEntity) : Pending
    data class Forget(val e: AddressHistoryEntity) : Pending
    data object Clear : Pending
}

@Composable
fun ManagerScreen(onBack: () -> Unit, onOpenInbox: () -> Unit, vm: ManagerViewModel = hiltViewModel()) {
    val ui by vm.ui.collectAsState()
    val now by rememberNow(1_000)
    val ctx = LocalContext.current
    val motion = LocalMotion.current
    val snackbar = remember { SnackbarHostState() }
    var pending by remember { mutableStateOf<Pending?>(null) }

    val sSwitched = stringResource(R.string.mgr_switched)
    val sForgotten = stringResource(R.string.mgr_forgotten)
    val sCleared = stringResource(R.string.mgr_cleared)
    val sExpired = stringResource(R.string.mgr_fail_expired)
    val sToken = stringResource(R.string.mgr_fail_token)
    val sGone = stringResource(R.string.mgr_fail_gone)
    LaunchedEffect(Unit) {
        vm.events.collect { ev ->
            when (ev) {
                is ManagerEvent.Switched -> snackbar.showSnackbar(sSwitched)
                is ManagerEvent.SwitchFailed -> snackbar.showSnackbar(when (ev.reason) { ActivateResult.EXPIRED -> sExpired; ActivateResult.TOKEN_MISSING -> sToken; else -> sGone })
                ManagerEvent.Forgotten -> snackbar.showSnackbar(sForgotten)
                ManagerEvent.HistoryCleared -> snackbar.showSnackbar(sCleared)
            }
        }
    }

    Scaffold(
        topBar = {
            TmTopBar(stringResource(R.string.mgr_title), onBack = onBack, actions = {
                if (ui.keepHistory && ui.items.isNotEmpty()) IconButton(onClick = { pending = Pending.Clear }, modifier = Modifier.size(Space.minTouch)) {
                    Icon(Icons.Filled.DeleteSweep, stringResource(R.string.history_clear))
                }
            })
        },
        snackbarHost = { SnackbarHost(snackbar) },
    ) { pad ->
        LazyColumn(Modifier.padding(pad), verticalArrangement = Arrangement.spacedBy(Space.s)) {
            item("note") {
                Text(stringResource(R.string.mgr_note_temp), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = Space.screenHorizontal, vertical = Space.s))
            }
            item("err") {
                ui.error?.let { StatusBanner(it.message(), BannerKind.ERROR, Modifier.padding(horizontal = Space.l)) }
            }
            item("current") {
                SectionHeader(stringResource(R.string.mgr_current))
                val cur = ui.current
                TmCard(Modifier.animateContentSize(motion.spec(Motion.Medium))) {
                    Column(Modifier.fillMaxWidth().padding(Space.l)) {
                        if (cur == null) {
                            Text(stringResource(R.string.mgr_no_current), style = MaterialTheme.typography.bodyLarge)
                        } else {
                            SelectionContainer { Text(cur.address, style = MaterialTheme.typography.titleMedium) }
                            Text(
                                stringResource(R.string.history_provider, cur.provider.displayName) + " · " +
                                    stringResource(R.string.mgr_expires_in, ExpiryPolicy.format(ExpiryPolicy.remainingMs(now, cur.expiresAtMs))),
                                style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant,
                            )
                            if (cur.expiryAssumed) Text(stringResource(R.string.home_assumed_expiry), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                            Spacer(Modifier.size(Space.m))
                            val copied = stringResource(R.string.home_copied)
                            Row(horizontalArrangement = Arrangement.spacedBy(Space.s)) {
                                FilledTonalButton(onClick = { Platform.copy(ctx, "address", cur.address); android.widget.Toast.makeText(ctx, copied, android.widget.Toast.LENGTH_SHORT).show() }) {
                                    Icon(Icons.Filled.ContentCopy, null, Modifier.size(18.dp)); Spacer(Modifier.width(Space.xs)); Text(stringResource(R.string.common_copy))
                                }
                                FilledTonalButton(onClick = { Platform.shareText(ctx, cur.address) }) {
                                    Icon(Icons.Filled.Share, null, Modifier.size(18.dp)); Spacer(Modifier.width(Space.xs)); Text(stringResource(R.string.common_share))
                                }
                            }
                            Spacer(Modifier.size(Space.s))
                            OutlinedButton(onClick = onOpenInbox) { Icon(Icons.Filled.Inbox, null, Modifier.size(18.dp)); Spacer(Modifier.width(Space.xs)); Text(stringResource(R.string.home_open_inbox)) }
                        }
                        Spacer(Modifier.size(Space.s))
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Button(onClick = { if (ui.currentWouldBeLost) pending = Pending.Create else vm.create() }, enabled = !ui.creating) {
                                if (ui.creating) CircularProgressIndicator(Modifier.size(18.dp), strokeWidth = 2.dp, color = MaterialTheme.colorScheme.onPrimary)
                                else Icon(Icons.Filled.Add, null, Modifier.size(18.dp))
                                Spacer(Modifier.width(Space.xs)); Text(stringResource(if (ui.creating) R.string.create_creating else R.string.mgr_create_new))
                            }
                            if (ui.creating) TextButton(onClick = vm::cancelCreate) { Text(stringResource(R.string.common_cancel)) }
                        }
                    }
                }
            }
            item("limits") {
                Text(stringResource(R.string.mgr_limits), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = Space.screenHorizontal))
            }
            item("recent") { SectionHeader(stringResource(R.string.mgr_recent)) }
            if (!ui.keepHistory) item("off") {
                Text(stringResource(R.string.history_disabled_body), style = MaterialTheme.typography.bodyMedium, modifier = Modifier.padding(horizontal = Space.screenHorizontal))
            } else if (ui.items.isEmpty()) item("empty") {
                Text(stringResource(R.string.history_empty_body), style = MaterialTheme.typography.bodyMedium, modifier = Modifier.padding(horizontal = Space.screenHorizontal))
            } else items(ui.items, key = { it.id }) { e ->
                val expired = ExpiryPolicy.isExpired(now, e.expiresAt)
                val current = ui.current?.let { it.address == e.address && it.provider.name == e.provider } == true
                Column(Modifier.animateItem()) {
                    Row(
                        Modifier.fillMaxWidth().heightIn(min = 64.dp)
                            .clickable(enabled = !expired && !current) { if (ui.currentWouldBeLost) pending = Pending.Switch(e) else vm.switchTo(e) }
                            .padding(start = Space.l, top = Space.s, bottom = Space.s),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Column(Modifier.weight(1f)) {
                            Text(e.address, style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis,
                                color = if (expired) MaterialTheme.colorScheme.onSurfaceVariant else MaterialTheme.colorScheme.onSurface)
                            Text(stringResource(R.string.history_provider, ProviderId.fromName(e.provider)?.displayName ?: e.provider),
                                style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        AssistChip(onClick = {}, enabled = false, label = {
                            Text(stringResource(if (current) R.string.history_current else if (expired) R.string.history_expired else R.string.history_active))
                        })
                        if (!current) IconButton(onClick = { pending = Pending.Forget(e) }, modifier = Modifier.size(Space.minTouch)) {
                            Icon(Icons.Filled.DeleteOutline, stringResource(R.string.mgr_forget))
                        }
                    }
                    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                }
            }
            item("end") { Spacer(Modifier.size(Space.xxl).navigationBarsPadding()) }
        }
    }

    when (val p = pending) {
        null -> Unit
        Pending.Create -> ConfirmDialog(
            title = stringResource(R.string.mgr_create_new), body = stringResource(R.string.mgr_confirm_leave),
            confirmLabel = stringResource(R.string.mgr_create_new), onConfirm = { vm.create(); pending = null }, onDismiss = { pending = null },
        )
        is Pending.Switch -> ConfirmDialog(
            title = stringResource(R.string.mgr_switch), body = stringResource(R.string.mgr_confirm_leave),
            confirmLabel = stringResource(R.string.mgr_switch), onConfirm = { vm.switchTo(p.e); pending = null }, onDismiss = { pending = null },
        )
        is Pending.Forget -> ConfirmDialog(
            title = stringResource(R.string.mgr_forget), body = stringResource(R.string.mgr_confirm_forget, p.e.address),
            confirmLabel = stringResource(R.string.mgr_forget), onConfirm = { vm.forget(p.e); pending = null }, onDismiss = { pending = null },
        )
        Pending.Clear -> ConfirmDialog(
            title = stringResource(R.string.history_clear), body = stringResource(R.string.history_clear_confirm),
            confirmLabel = stringResource(R.string.common_clear), onConfirm = { vm.clearHistory(); pending = null }, onDismiss = { pending = null },
        )
    }
}
