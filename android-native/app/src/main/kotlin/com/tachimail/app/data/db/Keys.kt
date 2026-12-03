package com.tachimail.app.data.db

import java.security.MessageDigest

object Keys {
    fun inboxKey(provider: String, address: String) = "$provider|${address.lowercase()}"

    fun messageKey(provider: String, address: String, messageId: String): String {
        val d = MessageDigest.getInstance("SHA-256").digest("$provider|${address.lowercase()}|$messageId".toByteArray())
        return d.joinToString("") { "%02x".format(it) }
    }
}
