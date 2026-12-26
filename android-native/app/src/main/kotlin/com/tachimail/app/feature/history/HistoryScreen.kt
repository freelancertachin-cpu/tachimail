package com.tachimail.app.feature.history

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.DeleteSweep
import androidx.compose.material.icons.filled.History
import androidx.compose.material3.AssistChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.hilt.navigation.compose.hiltViewModel
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.ConfirmDialog
import com.tachimail.app.core.designsystem.EmptyState
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.TmTopBar
import com.tachimail.app.core.designsystem.rememberNow
import com.tachimail.app.core.util.Platform
import com.tachimail.app.data.provider.ProviderId
import com.tachimail.app.domain.session.ExpiryPolicy

@Composable
fun HistoryScreen(onOpenInbox: () -> Unit, vm: HistoryViewModel = hiltViewModel()) {
    val ui by vm.ui.collectAsState()
    val now by rememberNow(10_000)
    var confirm by remember { mutableStateOf(false) }

    Scaffold(topBar = {
        TmTopBar(stringResource(R.string.history_title), actions = {
            if (ui.enabled && ui.items.isNotEmpty()) {
                IconButton(onClick = { confirm = true }, modifier = Modifier.size(Space.minTouch)) {
                    Icon(Icons.Filled.DeleteSweep, stringResource(R.string.history_clear))
                }
            }
        })
    }) { pad ->
        Column(Modifier.padding(pad)) {
            when {
                !ui.enabled -> EmptyState(stringResource(R.string.history_disabled_title), stringResource(R.string.history_disabled_body), icon = Icons.Filled.History)
                ui.items.isEmpty() -> EmptyState(stringResource(R.string.history_empty_title), stringResource(R.string.history_empty_body), icon = Icons.Filled.History)
                else -> LazyColumn {
                    items(ui.items, key = { it.id }) { e ->
                        val expired = ExpiryPolicy.isExpired(now, e.expiresAt)
                        val current = e.address == ui.currentAddress
                        Row(
                            Modifier.animateItem().fillMaxWidth().heightIn(min = 64.dp)
                                .clickable(enabled = !expired && !current) { vm.open(e, onOpenInbox) }
                                .padding(horizontal = Space.l, vertical = Space.m),
                        ) {
                            Column(Modifier.weight(1f)) {
                                Text(e.address, style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis,
                                    color = if (expired) MaterialTheme.colorScheme.onSurfaceVariant else MaterialTheme.colorScheme.onSurface)
                                val provider = ProviderId.fromName(e.provider)?.displayName ?: e.provider
                                Text(
                                    stringResource(R.string.history_provider, provider) + " · " + stringResource(R.string.history_created, Platform.relative(e.createdAt, now)),
                                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant,
                                )
                            }
                            AssistChip(onClick = {}, enabled = false, label = {
                                Text(stringResource(if (current) R.string.history_current else if (expired) R.string.history_expired else R.string.history_active))
                            })
                        }
                        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                    }
                }
            }
        }
    }
    if (confirm) ConfirmDialog(
        title = stringResource(R.string.history_clear), body = stringResource(R.string.history_clear_confirm),
        confirmLabel = stringResource(R.string.common_clear), onConfirm = { vm.clear(); confirm = false }, onDismiss = { confirm = false },
    )
}
