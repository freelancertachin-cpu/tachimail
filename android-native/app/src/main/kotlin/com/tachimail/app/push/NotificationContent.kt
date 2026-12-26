package com.tachimail.app.push

import com.tachimail.app.data.prefs.NotificationDetail
import com.tachimail.app.data.provider.MessageSummary

/**
 * What a new-mail notification says, decided from the user's privacy setting. Pure, so it is unit-tested.
 * The body of an email and any detected code are NEVER part of a notification.
 * More than one new message always collapses to a count, whatever the setting, so senders of different mails never mix.
 */
data class NotificationContent(val kind: Kind, val count: Int, val sender: String = "", val subject: String = "") {
    enum class Kind { GENERIC, COUNT, SENDER, SENDER_SUBJECT }

    companion object {
        const val MAX_FIELD = 80

        fun clean(s: String): String {
            val t = s.filter { !it.isISOControl() && it != '\u202E' && it != '\u202D' && it != '\u2066' && it != '\u2067' && it != '\u2068' }.trim()
            return if (t.length > MAX_FIELD) t.take(MAX_FIELD - 1) + "…" else t
        }

        fun forNewMail(detail: NotificationDetail, messages: List<MessageSummary>): NotificationContent {
            val n = messages.size
            if (n == 0) return NotificationContent(Kind.GENERIC, 0)
            if (n > 1) return NotificationContent(Kind.COUNT, n)
            val m = messages.first()
            val sender = clean(m.fromName.ifBlank { m.fromAddress })
            return when (detail) {
                NotificationDetail.MINIMAL -> NotificationContent(Kind.GENERIC, 1)
                NotificationDetail.SENDER -> if (sender.isEmpty()) NotificationContent(Kind.GENERIC, 1) else NotificationContent(Kind.SENDER, 1, sender)
                NotificationDetail.SUBJECT -> {
                    val subject = clean(m.subject)
                    when {
                        sender.isEmpty() && subject.isEmpty() -> NotificationContent(Kind.GENERIC, 1)
                        subject.isEmpty() -> NotificationContent(Kind.SENDER, 1, sender)
                        sender.isEmpty() -> NotificationContent(Kind.GENERIC, 1)
                        else -> NotificationContent(Kind.SENDER_SUBJECT, 1, sender, subject)
                    }
                }
            }
        }
    }
}
