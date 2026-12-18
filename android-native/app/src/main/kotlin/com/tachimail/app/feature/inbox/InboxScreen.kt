package com.tachimail.app.feature.inbox

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Inbox
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.hilt.navigation.compose.hiltViewModel
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.BannerKind
import com.tachimail.app.core.designsystem.EmptyState
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.StatusBanner
import com.tachimail.app.core.designsystem.TmTopBar
import com.tachimail.app.core.designsystem.UnreadDot
import com.tachimail.app.core.designsystem.message
import com.tachimail.app.core.designsystem.rememberNow
import com.tachimail.app.core.util.Platform
import com.tachimail.app.data.repo.InboxMessage
import com.tachimail.app.data.repo.Insight
import com.tachimail.app.domain.session.Phase

private enum class Filter { ALL, UNREAD, CODE }

@Composable
fun InboxScreen(onOpenMessage: (String) -> Unit, vm: InboxViewModel = hiltViewModel()) {
    val session by vm.sessionState.collectAsState()
    val inbox by vm.inboxState.collectAsState()
    val insights by vm.insights.collectAsState()
    val settings by vm.settings.collectAsState()
    val now by rememberNow(5_000)
    var searching by rememberSaveable { mutableStateOf(false) }
    var query by rememberSaveable { mutableStateOf("") }
    var filter by rememberSaveable { mutableStateOf(Filter.ALL) }

    Scaffold(
        topBar = {
            TmTopBar(stringResource(R.string.inbox_title), actions = {
                IconButton(onClick = { searching = !searching; if (!searching) query = "" }, modifier = Modifier.size(Space.minTouch)) {
                    Icon(if (searching) Icons.Filled.Close else Icons.Filled.Search, stringResource(R.string.cd_search))
                }
                IconButton(onClick = vm::refresh, modifier = Modifier.size(Space.minTouch)) {
                    Icon(Icons.Filled.Refresh, stringResource(R.string.inbox_refresh))
                }
            })
        },
    ) { pad ->
        Column(Modifier.padding(pad)) {
            if (session.phase != Phase.ACTIVE) {
                EmptyState(stringResource(R.string.inbox_title), stringResource(R.string.inbox_no_address), icon = Icons.Filled.Inbox)
                return@Column
            }
            if (inbox.refreshing) LinearProgressIndicator(Modifier.fillMaxWidth()) else Spacer(Modifier.size(4.dp))
            inbox.error?.let { StatusBanner(it.message(), BannerKind.WARNING, Modifier.padding(horizontal = Space.l, vertical = Space.xs)) }
            if (searching) {
                OutlinedTextField(
                    value = query, onValueChange = { query = it }, singleLine = true,
                    placeholder = { Text(stringResource(R.string.inbox_search_hint)) },
                    modifier = Modifier.fillMaxWidth().padding(horizontal = Space.l, vertical = Space.xs),
                )
            }
            Row(Modifier.padding(horizontal = Space.l), horizontalArrangement = Arrangement.spacedBy(Space.s)) {
                FilterChip(filter == Filter.ALL, { filter = Filter.ALL }, { Text(stringResource(R.string.inbox_filter_all)) })
                FilterChip(filter == Filter.UNREAD, { filter = Filter.UNREAD }, { Text(stringResource(R.string.inbox_filter_unread)) })
                FilterChip(filter == Filter.CODE, { filter = Filter.CODE }, { Text(stringResource(R.string.inbox_filter_codes)) })
            }
            val q = query.trim().lowercase()
            val shown = inbox.messages.filter { m ->
                (filter == Filter.ALL || (filter == Filter.UNREAD && !m.read) || (filter == Filter.CODE && insights[m.id]?.hasCode == true)) &&
                    (q.isEmpty() || m.summary.subject.lowercase().contains(q) || m.summary.fromAddress.lowercase().contains(q) || m.summary.fromName.lowercase().contains(q))
            }
            inbox.lastUpdatedMs?.let {
                val rel = if (now - it < 10_000) stringResource(R.string.inbox_just_now) else Platform.relative(it, now).toString()
                Text(stringResource(R.string.inbox_last_updated, rel), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = Space.l, vertical = Space.xs))
            }
            when {
                inbox.messages.isEmpty() -> EmptyState(stringResource(R.string.inbox_empty_title), stringResource(R.string.inbox_empty_body), icon = Icons.Filled.Inbox)
                shown.isEmpty() -> EmptyState(stringResource(R.string.inbox_title), stringResource(R.string.inbox_no_results))
                else -> LazyColumn(Modifier.fillMaxWidth()) {
                    items(shown, key = { it.id }) { m ->
                        MessageRow(m, now, insights[m.id], settings.maskCodes, onClick = { onOpenMessage(m.id) })
                        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                    }
                }
            }
        }
    }
}

@Composable
private fun MessageRow(m: InboxMessage, now: Long, insight: Insight?, maskCodes: Boolean, onClick: () -> Unit) {
    val unreadLabel = stringResource(R.string.cd_unread_dot)
    val sender = m.summary.fromName.ifBlank { m.summary.fromAddress }.ifBlank { stringResource(R.string.inbox_unknown_sender) }
    val subject = m.summary.subject.ifBlank { stringResource(R.string.inbox_no_subject) }
    Row(
        Modifier.fillMaxWidth().heightIn(min = 64.dp).clickable(onClick = onClick).padding(horizontal = Space.l, vertical = Space.m),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.width(18.dp)) { if (!m.read) UnreadDot(Modifier.semantics { contentDescription = unreadLabel }) }
        Column(Modifier.weight(1f)) {
            Text(sender, style = MaterialTheme.typography.titleSmall, fontWeight = if (m.read) FontWeight.Normal else FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(subject, style = MaterialTheme.typography.bodyMedium, maxLines = 2, overflow = TextOverflow.Ellipsis,
                color = if (m.read) MaterialTheme.colorScheme.onSurfaceVariant else MaterialTheme.colorScheme.onSurface)
            if (insight?.hasCode == true) {
                Spacer(Modifier.size(Space.xs))
                Surface(shape = MaterialTheme.shapes.small, color = MaterialTheme.colorScheme.primaryContainer) {
                    Text(
                        stringResource(R.string.inbox_code_badge, if (maskCodes || insight.code == null) "••••••" else insight.code),
                        style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onPrimaryContainer,
                        modifier = Modifier.padding(horizontal = Space.s, vertical = 2.dp),
                    )
                }
            }
        }
        Spacer(Modifier.width(Space.m))
        Text(Platform.relative(m.receivedAtMs, now).toString(), style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}
