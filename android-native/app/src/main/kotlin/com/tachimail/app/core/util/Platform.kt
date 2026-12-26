package com.tachimail.app.core.util

import android.content.ClipData
import android.content.ClipDescription
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PersistableBundle
import android.text.format.DateUtils

object Platform {
    /**
     * Copies text. [sensitive] hides the content from the Android 13+ clipboard preview; [clearAfterMs] > 0
     * removes it again (only if our clip is still the primary clip, so we never wipe something the user copied later).
     */
    fun copy(context: Context, label: String, text: String, sensitive: Boolean = false, clearAfterMs: Long = 0L) {
        val cm = context.getSystemService(ClipboardManager::class.java) ?: return
        val clip = ClipData.newPlainText(label, text)
        if (sensitive && Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) {
            clip.description.extras = PersistableBundle().apply {
                if (Build.VERSION.SDK_INT >= 33) putBoolean(ClipDescription.EXTRA_IS_SENSITIVE, true)
                else putBoolean("android.content.extra.IS_SENSITIVE", true)
            }
        }
        cm.setPrimaryClip(clip)
        if (clearAfterMs > 0) {
            Handler(Looper.getMainLooper()).postDelayed({
                val cur = cm.primaryClip
                if (cur != null && cur.itemCount > 0 && cur.getItemAt(0).text?.toString() == text) {
                    if (Build.VERSION.SDK_INT >= 28) cm.clearPrimaryClip() else cm.setPrimaryClip(ClipData.newPlainText("", ""))
                }
            }, clearAfterMs)
        }
    }

    fun shareText(context: Context, text: String) {
        val i = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text)
        runCatching { context.startActivity(Intent.createChooser(i, null).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
    }

    fun relative(ms: Long, now: Long): CharSequence =
        DateUtils.getRelativeTimeSpanString(ms, now, DateUtils.MINUTE_IN_MILLIS, DateUtils.FORMAT_ABBREV_RELATIVE)
}

/** The hosting Activity (Compose gives a wrapped Context). */
tailrec fun Context.findActivity(): android.app.Activity? = when (this) {
    is android.app.Activity -> this
    is android.content.ContextWrapper -> baseContext.findActivity()
    else -> null
}
