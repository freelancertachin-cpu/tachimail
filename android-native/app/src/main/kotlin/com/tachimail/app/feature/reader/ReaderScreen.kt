package com.tachimail.app.feature.reader

import android.view.WindowManager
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
import androidx.compose.material.icons.filled.Description
import androidx.compose.material.icons.filled.TextFields
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.IconButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import androidx.hilt.navigation.compose.hiltViewModel
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.BannerKind
import com.tachimail.app.core.designsystem.EmptyState
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.StatusBanner
import com.tachimail.app.core.designsystem.TmCard
import com.tachimail.app.core.designsystem.TmTheme
import com.tachimail.app.core.designsystem.TmTopBar
import com.tachimail.app.core.designsystem.message
import com.tachimail.app.core.util.Platform
import com.tachimail.app.core.util.findActivity
import com.tachimail.app.domain.extract.Level
import com.tachimail.app.domain.extract.LinkResult
import com.tachimail.app.domain.extract.OtpCandidate
import com.tachimail.app.domain.reader.ReaderHtml
import kotlinx.coroutines.launch

private fun Color.css(): String = String.format("#%06X", toArgb() and 0xFFFFFF)
private const val MASK = "••••••"

@Composable
fun ReaderScreen(onBack: () -> Unit, vm: ReaderViewModel = hiltViewModel()) {
    val ui by vm.ui.collectAsState()
    val settings by vm.settings.collectAsState()
    val ctx = LocalContext.current
    val snackbar = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()
    var pendingLink by rememberSaveable { mutableStateOf<String?>(null) }
    var pendingAnchor by rememberSaveable { mutableStateOf("") }
    val codeCopied = stringResource(R.string.reader_code_copied)
    val linkCopied = stringResource(R.string.link_copied)

    // Optional: hide content from screenshots / recents while the reader is open.
    DisposableEffect(settings.secureReader) {
        val w = ctx.findActivity()?.window
        if (settings.secureReader) w?.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
        onDispose { w?.clearFlags(WindowManager.LayoutParams.FLAG_SECURE) }
    }

    val ready = (ui as? ReaderUi.Ready)?.message
    Scaffold(
        topBar = {
            TmTopBar(stringResource(R.string.reader_title), onBack, actions = {
                if (ready != null && !ready.isEmpty) {
                    IconButton(onClick = { vm.setShowText(!ready.showText) }, modifier = Modifier.size(Space.minTouch)) {
                        Icon(
                            if (ready.showText) Icons.Filled.Description else Icons.Filled.TextFields,
                            stringResource(if (ready.showText) R.string.reader_view_html else R.string.reader_view_text),
                        )
                    }
                }
            })
        },
        snackbarHost = { SnackbarHost(snackbar) },
    ) { pad ->
        when (val s = ui) {
            ReaderUi.Loading -> Column(Modifier.padding(pad).fillMaxWidth().padding(Space.xxl), horizontalAlignment = Alignment.CenterHorizontally) {
                CircularProgressIndicator()
                Spacer(Modifier.height(Space.m))
                Text(stringResource(R.string.reader_loading), style = MaterialTheme.typography.bodyMedium)
            }
            is ReaderUi.Failed -> EmptyState(
                stringResource(R.string.reader_load_failed), s.kind.message(), Modifier.padding(pad),
                action = { Button(onClick = vm::load) { Text(stringResource(R.string.common_retry)) } },
            )
            is ReaderUi.Ready -> {
                val m = s.message
                Column(Modifier.padding(pad).verticalScroll(rememberScrollState())) {
                    Header(m.subject, m.fromName, m.fromAddress, m.receivedAtMs)
                    val otp = m.analysis.otp
                    if (otp != null) {
                        CodeCard(
                            otp, masked = settings.maskCodes,
                            onCopy = {
                                Platform.copy(ctx, "code", otp.code, sensitive = true, clearAfterMs = if (settings.clearClipboard) 60_000L else 0L)
                                scope.launch { snackbar.showSnackbar(codeCopied) }
                            },
                        )
                        Spacer(Modifier.height(Space.m))
                    }
                    m.analysis.primaryLink?.let { l ->
                        LinkCard(l, onOpen = { pendingLink = l.url; pendingAnchor = l.anchor })
                        Spacer(Modifier.height(Space.m))
                    }
                    if (m.analysis.others.isNotEmpty()) {
                        OtherCodes(m.analysis.others, masked = settings.maskCodes)
                        Spacer(Modifier.height(Space.m))
                    }
                    StatusBanner(stringResource(R.string.reader_untrusted_note), BannerKind.INFO, Modifier.padding(horizontal = Space.l))
                    if (m.remoteImages > 0 && !m.showText && !m.allowImages) {
                        Spacer(Modifier.height(Space.s))
                        StatusBanner(
                            stringResource(R.string.reader_images_blocked), BannerKind.INFO, Modifier.padding(horizontal = Space.l),
                            action = { TextButton(onClick = { vm.setAllowImages(true) }) { Text(stringResource(R.string.reader_load_images)) } },
                        )
                    }
                    HorizontalDivider(Modifier.padding(vertical = Space.m))
                    when {
                        m.isEmpty -> Text(stringResource(R.string.reader_empty_body), Modifier.padding(Space.l), color = MaterialTheme.colorScheme.onSurfaceVariant)
                        m.showText || m.bodyHtml.isBlank() -> SelectionContainer {
                            Text(m.plainText, Modifier.padding(horizontal = Space.l), style = MaterialTheme.typography.bodyLarge)
                        }
                        else -> {
                            val cs = MaterialTheme.colorScheme
                            val doc = remember(m.bodyHtml, m.allowImages, cs.surface, cs.onSurface, cs.primary) {
                                ReaderHtml.document(m.bodyHtml, m.allowImages, cs.surface.css(), cs.onSurface.css(), cs.primary.css())
                            }
                            SafeMailView(doc, m.allowImages, onLink = { pendingLink = it; pendingAnchor = "" }, modifier = Modifier.fillMaxWidth())
                        }
                    }
                    Spacer(Modifier.height(Space.xxl))
                }
            }
        }
    }
    pendingLink?.let { u ->
        LinkConfirmDialog(u, pendingAnchor, onDismiss = { pendingLink = null }, onCopied = { scope.launch { snackbar.showSnackbar(linkCopied) } })
    }
}

@Composable
private fun Header(subject: String, name: String, address: String, at: Long) {
    val sender = name.ifBlank { address }
    Column(Modifier.padding(horizontal = Space.l, vertical = Space.m)) {
        Text(subject.ifBlank { stringResource(R.string.inbox_no_subject) }, style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.SemiBold)
        Spacer(Modifier.height(Space.xs))
        Text(stringResource(R.string.reader_from, if (name.isNotBlank() && address.isNotBlank()) "$name <$address>" else sender.ifBlank { stringResource(R.string.inbox_unknown_sender) }),
            style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Text(Platform.relative(at, System.currentTimeMillis()).toString(), style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

@Composable
private fun CodeCard(otp: OtpCandidate, masked: Boolean, onCopy: () -> Unit) {
    var revealed by rememberSaveable { mutableStateOf(false) }
    val hidden = masked && !revealed
    val spoken = otp.code.toList().joinToString(" ")
    val level = stringResource(when (otp.level) {
        Level.STRONG -> R.string.reader_code_level_strong
        Level.LIKELY -> R.string.reader_code_level_likely
        else -> R.string.reader_code_level_possible
    })
    TmCard {
        Column(Modifier.padding(Space.l)) {
            Text(stringResource(R.string.reader_code_title), style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(Space.xs))
            Text(
                if (hidden) MASK else otp.display,
                modifier = Modifier.semantics { contentDescription = if (hidden) MASK else spoken },
                fontFamily = FontFamily.Monospace, fontSize = 32.sp, fontWeight = FontWeight.Bold, color = TmTheme.colors.onCodeSurface,
            )
            Text(level, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            if (otp.expiryText.isNotBlank()) {
                Text(stringResource(R.string.reader_code_expiry, otp.expiryText), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Spacer(Modifier.height(Space.m))
            Row(horizontalArrangement = Arrangement.spacedBy(Space.s)) {
                Button(onClick = onCopy) { Text(stringResource(R.string.reader_copy_code)) }
                if (masked) OutlinedButton(onClick = { revealed = !revealed }) {
                    Text(stringResource(if (revealed) R.string.reader_code_hide else R.string.reader_code_show))
                }
            }
        }
    }
}

@Composable
private fun OtherCodes(others: List<OtpCandidate>, masked: Boolean) {
    TmCard {
        Column(Modifier.padding(Space.l)) {
            Text(stringResource(R.string.reader_other_codes), style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(Space.xs))
            others.forEach { o ->
                Text(if (masked) MASK else o.display, fontFamily = FontFamily.Monospace, style = MaterialTheme.typography.titleMedium)
            }
        }
    }
}

@Composable
private fun LinkCard(l: LinkResult, onOpen: () -> Unit) {
    val type = when (l.type) {
        "verification" -> R.string.link_type_verification
        "password_reset" -> R.string.link_type_password_reset
        else -> R.string.link_type_login
    }
    TmCard {
        Column(Modifier.padding(Space.l)) {
            Text(stringResource(R.string.reader_link_title), style = MaterialTheme.typography.labelLarge, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text(stringResource(type), style = MaterialTheme.typography.titleMedium)
            Text(l.host, style = MaterialTheme.typography.bodyMedium, fontFamily = FontFamily.Monospace)
            Spacer(Modifier.height(Space.m))
            OutlinedButton(onClick = onOpen) { Text(stringResource(R.string.reader_open_link)) }
        }
    }
}
