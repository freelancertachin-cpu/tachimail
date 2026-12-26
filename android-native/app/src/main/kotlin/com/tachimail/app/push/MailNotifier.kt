package com.tachimail.app.push

import android.Manifest
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import com.tachimail.app.MainActivity
import com.tachimail.app.R
import com.tachimail.app.data.prefs.NotificationDetail
import com.tachimail.app.data.provider.MessageSummary

/** Builds and posts the two local notifications. Content comes only from [NotificationContent]; never the mail body. */
object MailNotifier {
    private const val ID_NEW_MAIL = 1001
    private const val ID_EXPIRY = 1002

    fun canPost(ctx: Context): Boolean {
        if (Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return false
        return NotificationManagerCompat.from(ctx).areNotificationsEnabled()
    }

    private fun openInbox(ctx: Context): PendingIntent {
        val i = Intent(Intent.ACTION_VIEW, Uri.parse("tachimail://inbox"), ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
        return PendingIntent.getActivity(ctx, 0, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }

    @android.annotation.SuppressLint("MissingPermission") // canPost() checks POST_NOTIFICATIONS and the notification setting first
    fun newMail(ctx: Context, detail: NotificationDetail, messages: List<MessageSummary>) {
        if (!canPost(ctx) || messages.isEmpty()) return
        NotificationChannels.ensure(ctx)
        val c = NotificationContent.forNewMail(detail, messages)
        val title = ctx.getString(R.string.notif_new_mail_title)
        val generic = ctx.getString(R.string.notif_new_mail_text)
        val text = when (c.kind) {
            NotificationContent.Kind.GENERIC -> generic
            NotificationContent.Kind.COUNT -> ctx.resources.getQuantityString(R.plurals.notif_new_mail_count, c.count, c.count)
            NotificationContent.Kind.SENDER -> ctx.getString(R.string.notif_text_sender, c.sender)
            NotificationContent.Kind.SENDER_SUBJECT -> ctx.getString(R.string.notif_text_sender_subject, c.sender, c.subject)
        }
        // On a locked screen only the generic text is visible, whatever detail level is chosen.
        val public = NotificationCompat.Builder(ctx, NotificationChannels.NEW_MAIL)
            .setSmallIcon(R.drawable.ic_stat_mail).setContentTitle(title).setContentText(generic).build()
        val n = NotificationCompat.Builder(ctx, NotificationChannels.NEW_MAIL)
            .setSmallIcon(R.drawable.ic_stat_mail).setContentTitle(title).setContentText(text)
            .setStyle(NotificationCompat.BigTextStyle().bigText(text))
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setPublicVersion(public)
            .setCategory(NotificationCompat.CATEGORY_EMAIL).setAutoCancel(true).setOnlyAlertOnce(true)
            .setContentIntent(openInbox(ctx)).build()
        runCatching { NotificationManagerCompat.from(ctx).notify(ID_NEW_MAIL, n) }
    }

    @android.annotation.SuppressLint("MissingPermission") // canPost() checks first
    fun expiring(ctx: Context) {
        if (!canPost(ctx)) return
        NotificationChannels.ensure(ctx)
        val n = NotificationCompat.Builder(ctx, NotificationChannels.EXPIRY)
            .setSmallIcon(R.drawable.ic_stat_mail).setContentTitle(ctx.getString(R.string.notif_expiry_title)).setContentText(ctx.getString(R.string.notif_expiry_text))
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE).setAutoCancel(true).setPriority(NotificationCompat.PRIORITY_LOW)
            .setContentIntent(openInbox(ctx)).build()
        runCatching { NotificationManagerCompat.from(ctx).notify(ID_EXPIRY, n) }
    }

    fun cancelAll(ctx: Context) { NotificationManagerCompat.from(ctx).cancel(ID_NEW_MAIL); NotificationManagerCompat.from(ctx).cancel(ID_EXPIRY) }
}
