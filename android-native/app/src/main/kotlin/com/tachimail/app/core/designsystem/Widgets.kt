package com.tachimail.app.core.designsystem

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.background
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.tachimail.app.R
import com.tachimail.app.domain.session.ExpiryPolicy

/** Circular countdown. Colour shifts to the warning role for the last 5 minutes; progress is never colour-only (text inside). */
@Composable
fun ExpiryRing(remainingMs: Long, totalMs: Long = 3_600_000L, size: Dp = 112.dp) {
    val tm = TmTheme.colors
    val cs = MaterialTheme.colorScheme
    val expiring = remainingMs in 1..ExpiryPolicy.WARN_MS
    val color = if (expiring) tm.warning else cs.primary
    val track = cs.surfaceVariant
    val text = ExpiryPolicy.format(remainingMs)
    val desc = stringResource(R.string.cd_expiry_ring, text)
    Box(Modifier.size(size).semantics { contentDescription = desc }, contentAlignment = Alignment.Center) {
        Canvas(Modifier.size(size)) {
            val stroke = Stroke(width = 8.dp.toPx(), cap = StrokeCap.Round)
            val inset = stroke.width / 2
            val arc = Size(this.size.width - stroke.width, this.size.height - stroke.width)
            drawArc(track, 0f, 360f, false, Offset(inset, inset), arc, style = stroke)
            val sweep = 360f * (remainingMs.toFloat() / totalMs).coerceIn(0f, 1f)
            drawArc(color, -90f, sweep, false, Offset(inset, inset), arc, style = stroke)
        }
        Text(text, style = MaterialTheme.typography.titleLarge, color = if (expiring) tm.warning else cs.onSurface)
    }
}

@Composable
fun UnreadDot(modifier: Modifier = Modifier) {
    Box(modifier.size(10.dp).background(MaterialTheme.colorScheme.primary, CircleShape))
}
