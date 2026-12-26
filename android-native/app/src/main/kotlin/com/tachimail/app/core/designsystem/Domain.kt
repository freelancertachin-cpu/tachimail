package com.tachimail.app.core.designsystem

import androidx.compose.runtime.Composable
import androidx.compose.runtime.State
import androidx.compose.runtime.produceState
import androidx.compose.ui.res.stringResource
import com.tachimail.app.R
import com.tachimail.app.data.provider.ErrorKind
import kotlinx.coroutines.delay

@Composable
fun ErrorKind.message(): String = stringResource(
    when (this) {
        ErrorKind.OFFLINE -> R.string.err_offline
        ErrorKind.RATE_LIMITED -> R.string.err_rate_limited
        ErrorKind.PROVIDER_DOWN -> R.string.err_provider_down
        ErrorKind.NETWORK -> R.string.err_network
        ErrorKind.MALFORMED -> R.string.err_malformed
        ErrorKind.NOT_FOUND, ErrorKind.GONE -> R.string.err_not_found
        ErrorKind.UNKNOWN -> R.string.err_unknown
    }
)

/** Wall clock that ticks once per second while composed. */
@Composable
fun rememberNow(periodMs: Long = 1_000L): State<Long> = produceState(System.currentTimeMillis()) {
    while (true) { delay(periodMs); value = System.currentTimeMillis() }
}
