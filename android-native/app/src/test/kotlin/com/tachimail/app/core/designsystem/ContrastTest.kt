package com.tachimail.app.core.designsystem

import com.google.common.truth.Truth.assertWithMessage
import org.junit.Test
import kotlin.math.pow

/** WCAG 2.x contrast for every text/background pair the UI uses, in both themes. */
class ContrastTest {
    private fun lin(c: Int): Double { val s = c / 255.0; return if (s <= 0.03928) s / 12.92 else ((s + 0.055) / 1.055).pow(2.4) }
    private fun lum(v: Long): Double {
        val r = ((v shr 16) and 0xFF).toInt(); val g = ((v shr 8) and 0xFF).toInt(); val b = (v and 0xFF).toInt()
        return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
    }
    private fun ratio(a: Long, b: Long): Double { val x = lum(a); val y = lum(b); return (maxOf(x, y) + 0.05) / (minOf(x, y) + 0.05) }

    private fun check(name: String, pairs: List<Triple<String, Long, Long>>, min: Double = 4.5) {
        val failures = pairs.filter { ratio(it.second, it.third) < min }
            .map { "${it.first}: ${"%.2f".format(ratio(it.second, it.third))}" }
        assertWithMessage("$name pairs below $min:1").that(failures).isEmpty()
    }

    @Test fun lightTextPairs() = with(TmPalette.Light) {
        check("light", listOf(
            Triple("onPrimary/primary", onPrimary, primary),
            Triple("onPrimaryContainer/primaryContainer", onPrimaryContainer, primaryContainer),
            Triple("onSecondary/secondary", onSecondary, secondary),
            Triple("onSecondaryContainer/secondaryContainer", onSecondaryContainer, secondaryContainer),
            Triple("onTertiary/tertiary", onTertiary, tertiary),
            Triple("onTertiaryContainer/tertiaryContainer", onTertiaryContainer, tertiaryContainer),
            Triple("onSurface/surface", onSurface, surface),
            Triple("onSurface/containerLow", onSurface, containerLow),
            Triple("onSurface/containerHighest", onSurface, containerHighest),
            Triple("onSurfaceVariant/surface", onSurfaceVariant, surface),
            Triple("onSurfaceVariant/containerLow", onSurfaceVariant, containerLow),
            Triple("onSurfaceVariant/surfaceVariant", onSurfaceVariant, surfaceVariant),
            Triple("primary/surface", primary, surface),
            Triple("primary/containerLow", primary, containerLow),
            Triple("error/surface", error, surface),
            Triple("onError/error", onError, error),
            Triple("onErrorContainer/errorContainer", onErrorContainer, errorContainer),
            Triple("success/surface", success, surface),
            Triple("onSuccessContainer/successContainer", onSuccessContainer, successContainer),
            Triple("warning/surface", warning, surface),
            Triple("onWarningContainer/warningContainer", onWarningContainer, warningContainer),
            Triple("onCodeSurface/codeSurface", onCodeSurface, codeSurface),
            Triple("inverseOnSurface/inverseSurface", inverseOnSurface, inverseSurface),
        ))
    }

    @Test fun darkTextPairs() = with(TmPalette.Dark) {
        check("dark", listOf(
            Triple("onPrimary/primary", onPrimary, primary),
            Triple("onPrimaryContainer/primaryContainer", onPrimaryContainer, primaryContainer),
            Triple("onSecondary/secondary", onSecondary, secondary),
            Triple("onSecondaryContainer/secondaryContainer", onSecondaryContainer, secondaryContainer),
            Triple("onTertiary/tertiary", onTertiary, tertiary),
            Triple("onTertiaryContainer/tertiaryContainer", onTertiaryContainer, tertiaryContainer),
            Triple("onSurface/surface", onSurface, surface),
            Triple("onSurface/containerLow", onSurface, containerLow),
            Triple("onSurface/containerHighest", onSurface, containerHighest),
            Triple("onSurfaceVariant/surface", onSurfaceVariant, surface),
            Triple("onSurfaceVariant/containerLow", onSurfaceVariant, containerLow),
            Triple("onSurfaceVariant/surfaceVariant", onSurfaceVariant, surfaceVariant),
            Triple("primary/surface", primary, surface),
            Triple("primary/containerLow", primary, containerLow),
            Triple("error/surface", error, surface),
            Triple("onError/error", onError, error),
            Triple("onErrorContainer/errorContainer", onErrorContainer, errorContainer),
            Triple("success/surface", success, surface),
            Triple("onSuccessContainer/successContainer", onSuccessContainer, successContainer),
            Triple("warning/surface", warning, surface),
            Triple("onWarningContainer/warningContainer", onWarningContainer, warningContainer),
            Triple("onCodeSurface/codeSurface", onCodeSurface, codeSurface),
            Triple("inverseOnSurface/inverseSurface", inverseOnSurface, inverseSurface),
        ))
    }

    @Test fun nonTextOutlineMeets3to1AgainstSurface() {
        check("light outline", listOf(Triple("outline/surface", TmPalette.Light.outline, TmPalette.Light.surface)), 3.0)
        check("dark outline", listOf(Triple("outline/surface", TmPalette.Dark.outline, TmPalette.Dark.surface)), 3.0)
    }
}
