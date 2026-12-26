package com.tachimail.app.core.designsystem

import androidx.compose.material3.ColorScheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.ui.graphics.Color

/** Brand seed #2049CF (same navy as the website). Tokens are hand-tuned; see ContrastTest. */
object TmPalette {
    object Light {
        const val primary = 0xFF2049CF
        const val onPrimary = 0xFFFFFFFF
        const val primaryContainer = 0xFFDDE4FF
        const val onPrimaryContainer = 0xFF0B1F63
        const val secondary = 0xFF4A5578
        const val onSecondary = 0xFFFFFFFF
        const val secondaryContainer = 0xFFE3E7F7
        const val onSecondaryContainer = 0xFF1A2140
        const val tertiary = 0xFF006B5E
        const val onTertiary = 0xFFFFFFFF
        const val tertiaryContainer = 0xFFCFF3EA
        const val onTertiaryContainer = 0xFF00201B
        const val background = 0xFFF7F8FC
        const val onBackground = 0xFF0F1530
        const val surface = 0xFFF7F8FC
        const val onSurface = 0xFF0F1530
        const val surfaceVariant = 0xFFE6E9F5
        const val onSurfaceVariant = 0xFF4F5876
        const val outline = 0xFF7A83A3
        const val outlineVariant = 0xFFC9CEE4
        const val error = 0xFFB3261E
        const val onError = 0xFFFFFFFF
        const val errorContainer = 0xFFFFDAD6
        const val onErrorContainer = 0xFF410002
        const val containerLowest = 0xFFFFFFFF
        const val containerLow = 0xFFF1F3FA
        const val container = 0xFFECEFF8
        const val containerHigh = 0xFFE6E9F5
        const val containerHighest = 0xFFE0E4F2
        const val inverseSurface = 0xFF2B3150
        const val inverseOnSurface = 0xFFF0F1FA
        const val inversePrimary = 0xFF9FB4FF
        // custom roles
        const val success = 0xFF0B7A4B
        const val onSuccess = 0xFFFFFFFF
        const val successContainer = 0xFFCFF3E0
        const val onSuccessContainer = 0xFF00261A
        const val warning = 0xFF9A4A00
        const val onWarning = 0xFFFFFFFF
        const val warningContainer = 0xFFFFEFD0
        const val onWarningContainer = 0xFF4A2A00
        const val codeSurface = 0xFFFFFFFF
        const val onCodeSurface = 0xFF0F1530
    }

    object Dark {
        const val primary = 0xFF9FB4FF
        const val onPrimary = 0xFF0B1020
        const val primaryContainer = 0xFF2049CF
        const val onPrimaryContainer = 0xFFFFFFFF
        const val secondary = 0xFFB3BDE0
        const val onSecondary = 0xFF1A2140
        const val secondaryContainer = 0xFF2B3358
        const val onSecondaryContainer = 0xFFDDE2F5
        const val tertiary = 0xFF6FD6A4
        const val onTertiary = 0xFF00391F
        const val tertiaryContainer = 0xFF00522F
        const val onTertiaryContainer = 0xFFA8F5C8
        const val background = 0xFF0B1020
        const val onBackground = 0xFFE8EBF8
        const val surface = 0xFF0B1020
        const val onSurface = 0xFFE8EBF8
        const val surfaceVariant = 0xFF1B2140
        const val onSurfaceVariant = 0xFFA9B1CE
        const val outline = 0xFF6B7499
        const val outlineVariant = 0xFF2B3358
        const val error = 0xFFFF8A80
        const val onError = 0xFF4B0A07
        const val errorContainer = 0xFF8C1D18
        const val onErrorContainer = 0xFFFFDAD6
        const val containerLowest = 0xFF070B18
        const val containerLow = 0xFF10162B
        const val container = 0xFF151B34
        const val containerHigh = 0xFF1B2140
        const val containerHighest = 0xFF232A4A
        const val inverseSurface = 0xFFE8EBF8
        const val inverseOnSurface = 0xFF0F1530
        const val inversePrimary = 0xFF2049CF
        const val success = 0xFF6FD6A4
        const val onSuccess = 0xFF00261A
        const val successContainer = 0xFF00522F
        const val onSuccessContainer = 0xFFA8F5C8
        const val warning = 0xFFFFB74D
        const val onWarning = 0xFF3A2000
        const val warningContainer = 0xFF4A3000
        const val onWarningContainer = 0xFFFFDDA8
        const val codeSurface = 0xFF151B34
        const val onCodeSurface = 0xFFE8EBF8
    }
}

internal fun c(v: Long) = Color(v)

val LightScheme: ColorScheme = with(TmPalette.Light) {
    lightColorScheme(
        primary = c(primary), onPrimary = c(onPrimary),
        primaryContainer = c(primaryContainer), onPrimaryContainer = c(onPrimaryContainer),
        secondary = c(secondary), onSecondary = c(onSecondary),
        secondaryContainer = c(secondaryContainer), onSecondaryContainer = c(onSecondaryContainer),
        tertiary = c(tertiary), onTertiary = c(onTertiary),
        tertiaryContainer = c(tertiaryContainer), onTertiaryContainer = c(onTertiaryContainer),
        background = c(background), onBackground = c(onBackground),
        surface = c(surface), onSurface = c(onSurface),
        surfaceVariant = c(surfaceVariant), onSurfaceVariant = c(onSurfaceVariant),
        outline = c(outline), outlineVariant = c(outlineVariant),
        error = c(error), onError = c(onError),
        errorContainer = c(errorContainer), onErrorContainer = c(onErrorContainer),
        surfaceContainerLowest = c(containerLowest), surfaceContainerLow = c(containerLow),
        surfaceContainer = c(container), surfaceContainerHigh = c(containerHigh),
        surfaceContainerHighest = c(containerHighest),
        inverseSurface = c(inverseSurface), inverseOnSurface = c(inverseOnSurface),
        inversePrimary = c(inversePrimary),
    )
}

val DarkScheme: ColorScheme = with(TmPalette.Dark) {
    darkColorScheme(
        primary = c(primary), onPrimary = c(onPrimary),
        primaryContainer = c(primaryContainer), onPrimaryContainer = c(onPrimaryContainer),
        secondary = c(secondary), onSecondary = c(onSecondary),
        secondaryContainer = c(secondaryContainer), onSecondaryContainer = c(onSecondaryContainer),
        tertiary = c(tertiary), onTertiary = c(onTertiary),
        tertiaryContainer = c(tertiaryContainer), onTertiaryContainer = c(onTertiaryContainer),
        background = c(background), onBackground = c(onBackground),
        surface = c(surface), onSurface = c(onSurface),
        surfaceVariant = c(surfaceVariant), onSurfaceVariant = c(onSurfaceVariant),
        outline = c(outline), outlineVariant = c(outlineVariant),
        error = c(error), onError = c(onError),
        errorContainer = c(errorContainer), onErrorContainer = c(onErrorContainer),
        surfaceContainerLowest = c(containerLowest), surfaceContainerLow = c(containerLow),
        surfaceContainer = c(container), surfaceContainerHigh = c(containerHigh),
        surfaceContainerHighest = c(containerHighest),
        inverseSurface = c(inverseSurface), inverseOnSurface = c(inverseOnSurface),
        inversePrimary = c(inversePrimary),
    )
}
