package com.tachimail.app.push

/**
 * Decides whether an FCM data message is a TachiMail wake-up. Only two fixed fields are ever read
 * (`type` and `v`); every other key is ignored and no part of the payload is ever displayed or stored.
 * The wake-up carries no mail content: the app then performs a normal background check on its own.
 */
object PushWake {
    const val TYPE = "wake"
    const val VERSION = "1"

    fun isWake(data: Map<String, String>): Boolean = data["type"] == TYPE && data["v"] == VERSION
}
