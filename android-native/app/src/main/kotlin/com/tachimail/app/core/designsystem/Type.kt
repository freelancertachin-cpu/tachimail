package com.tachimail.app.core.designsystem

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.unit.sp
import com.tachimail.app.R

/** Inter is bundled (SIL OFL). Bengali glyphs fall back to the system Noto Sans Bengali. */
val InterFamily = FontFamily(
    Font(R.font.inter_regular, FontWeight.Normal),
    Font(R.font.inter_medium, FontWeight.Medium),
    Font(R.font.inter_semibold, FontWeight.SemiBold),
    Font(R.font.inter_bold, FontWeight.Bold),
)

/** Bengali conjuncts and matras clip at Latin line heights, so line height is a token. */
const val BENGALI_LINE_HEIGHT_FACTOR = 1.3f

fun tmTypography(bengali: Boolean): Typography {
    val base = Typography()
    fun TextStyle.tm(): TextStyle {
        val lh = if (bengali && lineHeight.isSp) (lineHeight.value * BENGALI_LINE_HEIGHT_FACTOR / 1.0f).sp else lineHeight
        return copy(
            fontFamily = InterFamily,
            lineHeight = lh,
            lineHeightStyle = LineHeightStyle(
                alignment = LineHeightStyle.Alignment.Center,
                trim = LineHeightStyle.Trim.None,
            ),
        )
    }
    return Typography(
        displayLarge = base.displayLarge.tm(), displayMedium = base.displayMedium.tm(), displaySmall = base.displaySmall.tm(),
        headlineLarge = base.headlineLarge.tm(), headlineMedium = base.headlineMedium.tm(), headlineSmall = base.headlineSmall.tm(),
        titleLarge = base.titleLarge.copy(fontWeight = FontWeight.SemiBold).tm(),
        titleMedium = base.titleMedium.copy(fontWeight = FontWeight.SemiBold).tm(),
        titleSmall = base.titleSmall.tm(),
        bodyLarge = base.bodyLarge.tm(), bodyMedium = base.bodyMedium.tm(), bodySmall = base.bodySmall.tm(),
        labelLarge = base.labelLarge.tm(), labelMedium = base.labelMedium.tm(), labelSmall = base.labelSmall.tm(),
    )
}

/** Monospace-like code style: tabular figures, wide tracking. */
val CodeTextStyle = TextStyle(
    fontFamily = InterFamily,
    fontWeight = FontWeight.Bold,
    fontSize = 32.sp,
    letterSpacing = 6.sp,
    fontFeatureSettings = "tnum",
)
