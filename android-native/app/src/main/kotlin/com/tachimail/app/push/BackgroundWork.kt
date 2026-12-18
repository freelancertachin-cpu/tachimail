package com.tachimail.app.push

import android.content.Context
import androidx.work.CoroutineWorker
import androidx.work.Constraints
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.ExistingWorkPolicy
import androidx.work.NetworkType
import androidx.work.OneTimeWorkRequestBuilder
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import androidx.work.workDataOf
import com.tachimail.app.data.db.Keys
import com.tachimail.app.data.db.ReadStateDao
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.provider.ProviderChain
import com.tachimail.app.data.repo.SessionRepository
import com.tachimail.app.core.common.Clock
import com.tachimail.app.di.ApplicationScope
import dagger.Lazy
import dagger.hilt.EntryPoint
import dagger.hilt.InstallIn
import dagger.hilt.android.EntryPointAccessors
import dagger.hilt.components.SingletonComponent
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch
import java.util.concurrent.TimeUnit
import javax.inject.Inject
import javax.inject.Singleton

@EntryPoint
@InstallIn(SingletonComponent::class)
interface BackgroundEntryPoint {
    fun runner(): BackgroundRunner
}

/** Wires [BackgroundChecker] to the real repositories. */
@Singleton
class BackgroundRunner @Inject constructor(
    private val session: SessionRepository,
    private val chain: ProviderChain,
    private val readDao: ReadStateDao,
    private val seen: SeenStoreImpl,
    private val settings: SettingsRepository,
    private val clock: Clock,
) {
    suspend fun checker(ctx: Context) = BackgroundChecker(
        activeInbox = { session.restore(); session.state.value.activeInbox },
        list = { ib -> chain.provider(ib.provider).listMessages(ib) },
        readKeys = { ib -> readDao.observeKeys(Keys.inboxKey(ib.provider.name, ib.address)).first().toSet() },
        seen = seen,
        settings = { settings.settings.first() },
        appVisible = { AppVisibility.visible },
        notify = { _, msgs, s -> MailNotifier.newMail(ctx, s.notificationDetail, msgs) },
    )

    /** Expiry warning only if the same inbox is still active and really within the warning window. */
    suspend fun expiryWarning(ctx: Context, address: String): Boolean {
        session.restore()
        val s = settings.settings.first()
        val ib = session.state.value.activeInbox ?: return false
        if (!s.alertExpiry || ib.address != address || AppVisibility.visible) return false
        val left = ib.expiresAtMs - clock.now()
        if (left <= 0 || left > ScheduleDecision.WARN_BEFORE_MS + 90_000) return false
        MailNotifier.expiring(ctx)
        return true
    }
}

class MailCheckWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {
    override suspend fun doWork(): Result {
        val runner = EntryPointAccessors.fromApplication(applicationContext, BackgroundEntryPoint::class.java).runner()
        val forced = inputData.getBoolean(KEY_FORCED, false)
        return when (runner.checker(applicationContext).check(forced)) {
            is BackgroundChecker.Outcome.Retry -> if (runAttemptCount < 3) Result.retry() else Result.success()
            else -> Result.success()
        }
    }
    companion object { const val KEY_FORCED = "forced"; const val PERIODIC = "mail_check_periodic"; const val WAKE = "mail_check_wake" }
}

class ExpiryAlertWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {
    override suspend fun doWork(): Result {
        val address = inputData.getString(KEY_ADDRESS) ?: return Result.success()
        EntryPointAccessors.fromApplication(applicationContext, BackgroundEntryPoint::class.java).runner().expiryWarning(applicationContext, address)
        return Result.success()
    }
    companion object { const val KEY_ADDRESS = "address"; const val UNIQUE = "expiry_alert" }
}

/** Keeps WorkManager in step with the session and the notification settings. Started from the Application. */
@Singleton
class BackgroundScheduler @Inject constructor(
    private val session: Lazy<SessionRepository>,
    private val settings: SettingsRepository,
    private val clock: Clock,
    @ApplicationScope private val scope: CoroutineScope,
) {
    fun start(ctx: Context) {
        val wm = WorkManager.getInstance(ctx)
        scope.launch {
            combine(session.get().state, settings.settings) { st, s -> st.activeInbox to s }.distinctUntilChanged().collect { (ib, s) ->
                val d = ScheduleDecision.of(ib != null, ib?.expiresAtMs ?: 0L, clock.now(), s)
                if (d.periodicCheck) {
                    val req = PeriodicWorkRequestBuilder<MailCheckWorker>(ScheduleDecision.PERIOD_MIN, TimeUnit.MINUTES)
                        .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()).build()
                    wm.enqueueUniquePeriodicWork(MailCheckWorker.PERIODIC, ExistingPeriodicWorkPolicy.KEEP, req)
                } else wm.cancelUniqueWork(MailCheckWorker.PERIODIC)
                if (d.expiryAlertDelayMs != null && ib != null) {
                    val req = OneTimeWorkRequestBuilder<ExpiryAlertWorker>().setInitialDelay(d.expiryAlertDelayMs, TimeUnit.MILLISECONDS)
                        .setInputData(workDataOf(ExpiryAlertWorker.KEY_ADDRESS to ib.address)).build()
                    wm.enqueueUniqueWork(ExpiryAlertWorker.UNIQUE, ExistingWorkPolicy.REPLACE, req)
                } else wm.cancelUniqueWork(ExpiryAlertWorker.UNIQUE)
                if (ib == null) MailNotifier.cancelAll(ctx)
            }
        }
    }

    /** Called for an FCM wake-up: one immediate background check (needs "alert new mail" on; not the periodic setting). */
    fun enqueueWakeCheck(ctx: Context) {
        val req = OneTimeWorkRequestBuilder<MailCheckWorker>().setInputData(workDataOf(MailCheckWorker.KEY_FORCED to true))
            .setConstraints(Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build()).build()
        WorkManager.getInstance(ctx).enqueueUniqueWork(MailCheckWorker.WAKE, ExistingWorkPolicy.KEEP, req)
    }
}
