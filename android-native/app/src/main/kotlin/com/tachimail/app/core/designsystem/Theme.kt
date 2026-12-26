package com.tachimail.app.core.designsystem

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.unit.dp
import com.tachimail.app.data.prefs.ThemeMode

/** 4dp grid. */
object Space {
    val xs = 4.dp
    val s = 8.dp
    val m = 12.dp
    val l = 16.dp
    val xl = 24.dp
    val xxl = 32.dp
    val screenHorizontal = 20.dp
    val minTouch = 48.dp
}

val TmShapes = Shapes(
    extraSmall = RoundedCornerShape(8.dp),
    small = RoundedCornerShape(12.dp),
    medium = RoundedCornerShape(16.dp),
    large = RoundedCornerShape(24.dp),
    extraLarge = RoundedCornerShape(28.dp),
)

@Immutable
data class TmColors(
    val success: Color, val onSuccess: Color, val successContainer: Color, val onSuccessContainer: Color,
    val warning: Color, val onWarning: Color, val warningContainer: Color, val onWarningContainer: Color,
    val codeSurface: Color, val onCodeSurface: Color,
)

private val LightTm = with(TmPalette.Light) {
    TmColors(c(success), c(onSuccess), c(successContainer), c(onSuccessContainer),
        c(warning), c(onWarning), c(warningContainer), c(onWarningContainer), c(codeSurface), c(onCodeSurface))
}
private val DarkTm = with(TmPalette.Dark) {
    TmColors(c(success), c(onSuccess), c(successContainer), c(onSuccessContainer),
        c(warning), c(onWarning), c(warningContainer), c(onWarningContainer), c(codeSurface), c(onCodeSurface))
}

val LocalTmColors = staticCompositionLocalOf { LightTm }

object TmTheme {
    val colors: TmColors @Composable @ReadOnlyComposable get() = LocalTmColors.current
}

@Composable
fun resolveDarkTheme(mode: ThemeMode): Boolean = when (mode) {
    ThemeMode.SYSTEM -> isSystemInDarkTheme()
    ThemeMode.LIGHT -> false
    ThemeMode.DARK -> true
}

@Composable
fun TachiMailTheme(mode: ThemeMode, content: @Composable () -> Unit) {
    val dark = resolveDarkTheme(mode)
    val bengali = androidx.core.os.ConfigurationCompat.getLocales(LocalConfiguration.current).get(0)?.language == "bn"
    CompositionLocalProvider(LocalTmColors provides if (dark) DarkTm else LightTm) {
        MaterialTheme(
            colorScheme = if (dark) DarkScheme else LightScheme,
            typography = tmTypography(bengali),
            shapes = TmShapes,
            content = content,
        )
    }
}
