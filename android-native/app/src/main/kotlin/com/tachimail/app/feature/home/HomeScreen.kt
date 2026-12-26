package com.tachimail.app.feature.home

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ContentCopy
import androidx.compose.material.icons.filled.Inbox
import androidx.compose.material.icons.filled.MarkEmailRead
import androidx.compose.material.icons.filled.Share
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.pluralStringResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.BannerKind
import com.tachimail.app.core.designsystem.EmptyState
import com.tachimail.app.core.designsystem.ExpiryRing
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.StatusBanner
import com.tachimail.app.core.designsystem.TmCard
import com.tachimail.app.core.designsystem.TmTopBar
import com.tachimail.app.core.designsystem.message
import com.tachimail.app.core.designsystem.rememberNow
import com.tachimail.app.core.util.Platform
import com.tachimail.app.domain.session.ExpiryPolicy
import com.tachimail.app.domain.session.Phase

@Composable
fun HomeScreen(onOpenInbox: () -> Unit, vm: HomeViewModel = hiltViewModel()) {
    val s by vm.sessionState.collectAsState()
    val inbox by vm.inboxState.collectAsState()
    val ctx = LocalContext.current
    val now by rememberNow()

    Scaffold(topBar = { TmTopBar(stringResource(R.string.app_name)) }) { pad ->
        Column(Modifier.padding(pad)) {
            when (s.phase) {
                Phase.LOADING -> Unit
                Phase.IDLE -> EmptyState(
                    title = stringResource(R.string.home_empty_title), body = stringResource(R.string.home_empty_body),
                    icon = Icons.Filled.MarkEmailRead,
                    action = { CreateButton(s.creating, vm::createNew) },
                )
                Phase.EXPIRED, Phase.UNAVAILABLE -> EmptyState(
                    title = stringResource(if (s.phase == Phase.EXPIRED) R.string.home_expired_title else R.string.home_unavailable_title),
                    body = stringResource(if (s.phase == Phase.EXPIRED) R.string.home_expired_body else R.string.home_unavailable_body),
                    icon = Icons.Filled.MarkEmailRead,
                    action = { CreateButton(s.creating, vm::createNew) },
                )
                Phase.CREATE_FAILED -> EmptyState(
                    title = stringResource(R.string.create_failed_title),
                    body = (s.error?.message() ?: stringResource(R.string.create_failed_body)) + "\n" + stringResource(R.string.create_failed_body),
                    icon = Icons.Filled.MarkEmailRead,
                    action = { CreateButton(s.creating, vm::createNew, labelRes = R.string.common_retry) },
                )
                Phase.ACTIVE -> {
                    val inboxHandle = s.inbox!!
                    Column(Modifier.verticalScroll(rememberScrollState()).padding(vertical = Space.l), verticalArrangement = Arrangement.spacedBy(Space.l)) {
                        s.error?.let { StatusBanner(it.message(), BannerKind.ERROR, Modifier.padding(horizontal = Space.l)) }
                        if (s.usedFallback) {
                            StatusBanner(stringResource(R.string.home_provider_fallback, inboxHandle.provider.displayName), BannerKind.INFO, Modifier.padding(horizontal = Space.l))
                        }
                        TmCard {
                            Column(Modifier.fillMaxWidth().padding(Space.xl), horizontalAlignment = Alignment.CenterHorizontally) {
                                ExpiryRing(ExpiryPolicy.remainingMs(now, inboxHandle.expiresAtMs))
                                Spacer(Modifier.height(Space.l))
                                SelectionContainer {
                                    Text(inboxHandle.address, style = MaterialTheme.typography.titleLarge, textAlign = TextAlign.Center)
                                }
                                if (ExpiryPolicy.isExpiring(now, inboxHandle.expiresAtMs)) {
                                    Spacer(Modifier.height(Space.xs))
                                    Text(stringResource(R.string.home_expiring_soon), style = MaterialTheme.typography.labelLarge, color = com.tachimail.app.core.designsystem.TmTheme.colors.warning)
                                }
                                if (inboxHandle.expiryAssumed) {
                                    Spacer(Modifier.height(Space.xs))
                                    Text(stringResource(R.string.home_assumed_expiry), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant, textAlign = TextAlign.Center)
                                }
                                Spacer(Modifier.height(Space.l))
                                val copied = stringResource(R.string.home_copied)
                                Row(horizontalArrangement = Arrangement.spacedBy(Space.s)) {
                                    FilledTonalButton(onClick = { Platform.copy(ctx, "address", inboxHandle.address); android.widget.Toast.makeText(ctx, copied, android.widget.Toast.LENGTH_SHORT).show() }) {
                                        Icon(Icons.Filled.ContentCopy, null, Modifier.size(18.dp)); Spacer(Modifier.size(Space.s)); Text(stringResource(R.string.common_copy))
                                    }
                                    FilledTonalButton(onClick = { Platform.shareText(ctx, inboxHandle.address) }) {
                                        Icon(Icons.Filled.Share, null, Modifier.size(18.dp)); Spacer(Modifier.size(Space.s)); Text(stringResource(R.string.common_share))
                                    }
                                }
                            }
                        }
                        val count = inbox.messages.size
                        val unread = inbox.messages.count { !it.read }
                        TmCard {
                            Column(Modifier.fillMaxWidth().padding(Space.l)) {
                                Text(
                                    if (count == 0) stringResource(R.string.home_no_messages)
                                    else pluralStringResource(R.plurals.home_new_messages, count, count) + if (unread > 0) " · " + stringResource(R.string.home_unread_count, unread) else "",
                                    style = MaterialTheme.typography.bodyLarge,
                                )
                                Spacer(Modifier.height(Space.m))
                                Button(onClick = onOpenInbox) { Icon(Icons.Filled.Inbox, null, Modifier.size(18.dp)); Spacer(Modifier.size(Space.s)); Text(stringResource(R.string.home_open_inbox)) }
                            }
                        }
                        Row(Modifier.padding(horizontal = Space.l), verticalAlignment = Alignment.CenterVertically) {
                            OutlinedButton(onClick = vm::createNew, enabled = !s.creating) {
                                if (s.creating) CircularProgressIndicator(Modifier.size(18.dp), strokeWidth = 2.dp) else Icon(Icons.Filled.Add, null, Modifier.size(18.dp))
                                Spacer(Modifier.size(Space.s)); Text(stringResource(R.string.home_new_address))
                            }
                            if (s.creating) TextButton(onClick = vm::cancelCreate) { Text(stringResource(R.string.common_cancel)) }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun CreateButton(creating: Boolean, onClick: () -> Unit, labelRes: Int = R.string.home_create_address) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Button(onClick = onClick, enabled = !creating) {
            if (creating) { CircularProgressIndicator(Modifier.size(18.dp), strokeWidth = 2.dp, color = MaterialTheme.colorScheme.onPrimary); Spacer(Modifier.size(Space.s)) }
            Text(stringResource(if (creating) R.string.create_creating else labelRes))
        }
    }
}
