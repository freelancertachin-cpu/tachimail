package com.tachimail.app.feature.reader

import android.content.Intent
import android.net.Uri
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.layout.heightIn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.TmTheme
import com.tachimail.app.core.util.Platform
import com.tachimail.app.domain.extract.LinkWarning
import com.tachimail.app.domain.reader.LinkInfo
import com.tachimail.app.domain.reader.LinkKind
import com.tachimail.app.domain.reader.LinkPolicy

private fun LinkWarning.res(): Int = when (this) {
    LinkWarning.IP -> R.string.link_warn_ip
    LinkWarning.PUNY -> R.string.link_warn_puny
    LinkWarning.SUB -> R.string.link_warn_sub
    LinkWarning.HTTP -> R.string.link_warn_http
    LinkWarning.USER -> R.string.link_warn_user
    LinkWarning.MISMATCH -> R.string.link_warn_mismatch
}

/** Every link tapped in an email passes through here. Nothing opens without an explicit "Open". */
@Composable
fun LinkConfirmDialog(url: String, anchorText: String = "", onDismiss: () -> Unit, onCopied: () -> Unit = {}) {
    val ctx = LocalContext.current
    val info: LinkInfo = remember(url, anchorText) { LinkPolicy.inspect(url, anchorText) }
    if (info.kind == LinkKind.BLOCKED) {
        AlertDialog(
            onDismissRequest = onDismiss,
            text = { Text(stringResource(R.string.link_blocked)) },
            confirmButton = { TextButton(onClick = onDismiss) { Text(stringResource(R.string.common_ok)) } },
        )
        return
    }
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(stringResource(R.string.link_confirm_title)) },
        text = {
            Column(Modifier.heightIn(max = 360.dp).verticalScroll(rememberScrollState())) {
                if (info.host.isNotEmpty()) {
                    Text(stringResource(R.string.link_confirm_host, info.host), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
                    Spacer(Modifier.height(Space.s))
                }
                Text(info.url, style = MaterialTheme.typography.bodySmall, fontFamily = FontFamily.Monospace)
                // Copy lives in the body, not the button row: with long Bengali labels three buttons overflow the dialog's button row (seen on the emulator).
                TextButton(onClick = { Platform.copy(ctx, "link", info.url); onCopied(); onDismiss() }) { Text(stringResource(R.string.link_copy)) }
                if (info.warnings.isNotEmpty()) {
                    Spacer(Modifier.height(Space.m))
                    Column(verticalArrangement = Arrangement.spacedBy(Space.xs)) {
                        info.warnings.forEach { w ->
                            Row(verticalAlignment = Alignment.Top) {
                                Icon(Icons.Filled.Warning, null, tint = TmTheme.colors.warning, modifier = Modifier.size(20.dp))
                                Spacer(Modifier.size(Space.s))
                                Text(stringResource(w.res()), style = MaterialTheme.typography.bodyMedium)
                            }
                        }
                    }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = {
                val i = Intent(Intent.ACTION_VIEW, Uri.parse(info.url)).addCategory(Intent.CATEGORY_BROWSABLE)
                runCatching { ctx.startActivity(i) }
                onDismiss()
            }) { Text(stringResource(R.string.link_open)) }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text(stringResource(R.string.common_cancel)) } },
    )
}
