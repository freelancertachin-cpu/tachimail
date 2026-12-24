package com.tachimail.app.core.motion

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.slideInVertically
import kotlinx.coroutines.delay

/**
 * Fades and lifts its content in, [index] steps after the first item. Plays once per screen instance
 * (remembered across rotation), and shows instantly when motion is reduced.
 */
@Composable
fun StaggerItem(index: Int, modifier: Modifier = Modifier, key: Any = index, content: @Composable () -> Unit) {
    val motion = LocalMotion.current
    var shown by rememberSaveable(key) { mutableStateOf(motion.reduced) }
    LaunchedEffect(key, motion.reduced) {
        if (!shown) { delay(Motion.staggerDelay(index, motion.reduced).toLong()); shown = true }
    }
    AnimatedVisibility(
        visible = shown || motion.reduced, modifier = modifier,
        enter = if (motion.reduced) androidx.compose.animation.EnterTransition.None
        else fadeIn(tween(Motion.Medium, easing = Motion.Standard)) + slideInVertically(tween(Motion.Medium, easing = Motion.Standard)) { it / 16 },
    ) { content() }
}
