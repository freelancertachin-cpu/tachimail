package com.tachimail.app.core.common

fun interface Clock {
    fun now(): Long
    companion object {
        val System = Clock { java.lang.System.currentTimeMillis() }
    }
}
