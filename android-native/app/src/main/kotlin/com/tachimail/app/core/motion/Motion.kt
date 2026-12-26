package com.tachimail.app.core.motion

import android.content.Context
import android.provider.Settings
import androidx.compose.animation.EnterTransition
import androidx.compose.animation.ExitTransition
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.FiniteAnimationSpec
import androidx.compose.animation.core.snap
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.compose.ui.platform.LocalLifecycleOwner

/**
 * One motion vocabulary for the whole app. Short, restrained, and OFF when the user turned animations off in Android
 * (Developer options "Animator duration scale: off" or the accessibility "Remove animations" switch, both of which set the scale to 0).
 */
@Immutable
data class Motion(val reduced: Boolean) {
    fun <T> spec(ms: Int, delayMs: Int = 0): FiniteAnimationSpec<T> =
        if (reduced) snap() else tween(durationMillis = ms, delayMillis = delayMs, easing = Standard)

    fun enter(): EnterTransition =
        if (reduced) EnterTransition.None else fadeIn(tween(Medium, easing = Standard)) + slideInVertically(tween(Medium, easing = Standard)) { it / 24 }

    fun exit(): ExitTransition = if (reduced) ExitTransition.None else fadeOut(tween(Short, easing = Standard))

    fun fadeOnly(): EnterTransition = if (reduced) EnterTransition.None else fadeIn(tween(Medium, easing = Standard))

    fun collapse(): ExitTransition =
        if (reduced) ExitTransition.None else fadeOut(tween(Short)) + slideOutVertically(tween(Short, easing = Standard)) { -it / 24 }

    companion object {
        const val Short = 150
        const val Medium = 260
        const val Long = 420
        const val StaggerStepMs = 55
        const val StaggerMaxItems = 7
        val Standard = CubicBezierEasing(0.2f, 0f, 0f, 1f)

        /** True when the system animator duration scale is 0. Pure so it is unit-testable. */
        fun isReduced(animatorDurationScale: Float) = animatorDurationScale == 0f

        fun read(ctx: Context): Motion = Motion(isReduced(Settings.Global.getFloat(ctx.contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f)))

        /** Delay for the [index]th item of a staggered entrance; capped so long lists never feel slow. */
        fun staggerDelay(index: Int, reduced: Boolean): Int = if (reduced) 0 else index.coerceIn(0, StaggerMaxItems) * StaggerStepMs
    }
}

val LocalMotion = staticCompositionLocalOf { Motion(reduced = false) }

/** Reads the system setting now and again every time the app returns to the foreground. */
@Composable
fun ProvideMotion(forceReduced: Boolean? = null, content: @Composable () -> Unit) {
    val ctx = LocalContext.current
    val lifecycle = LocalLifecycleOwner.current.lifecycle
    val state = remember { mutableStateOf(Motion.read(ctx)) }
    androidx.compose.runtime.DisposableEffect(lifecycle) {
        val obs = LifecycleEventObserver { _, e -> if (e == Lifecycle.Event.ON_RESUME) state.value = Motion.read(ctx) }
        lifecycle.addObserver(obs)
        onDispose { lifecycle.removeObserver(obs) }
    }
    val m = if (forceReduced != null) Motion(forceReduced) else state.value
    CompositionLocalProvider(LocalMotion provides m, content = content)
}

/** Subtle press feedback for tappable surfaces. No-op when motion is reduced. */
@Composable
fun Modifier.pressScale(source: MutableInteractionSource, pressed: Float = 0.97f): Modifier {
    val motion = LocalMotion.current
    val isPressed by source.collectIsPressedAsState()
    val scale by animateFloatAsState(if (isPressed && !motion.reduced) pressed else 1f, animationSpec = motion.spec<Float>(Motion.Short), label = "press")
    return this.graphicsLayer { scaleX = scale; scaleY = scale }
}
