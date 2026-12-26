package com.tachimail.app.core.motion

import org.junit.Test
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue

class MotionTest {
    @Test fun scaleZeroIsReduced() = assertTrue(Motion.isReduced(0f))
    @Test fun normalScaleNotReduced() { assertFalse(Motion.isReduced(1f)); assertFalse(Motion.isReduced(0.5f)); assertFalse(Motion.isReduced(2f)) }
    @Test fun staggerIsZeroWhenReduced() = assertEquals(0, Motion.staggerDelay(5, reduced = true))
    @Test fun staggerGrowsThenCaps() {
        assertEquals(0, Motion.staggerDelay(0, false))
        assertEquals(Motion.StaggerStepMs * 3, Motion.staggerDelay(3, false))
        assertEquals(Motion.StaggerStepMs * Motion.StaggerMaxItems, Motion.staggerDelay(500, false))
        assertEquals(0, Motion.staggerDelay(-4, false))
    }
}
