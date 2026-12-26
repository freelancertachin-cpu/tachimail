package com.tachimail.app.di

import android.content.Context
import androidx.room.Room
import com.tachimail.app.core.security.Aead
import com.tachimail.app.core.security.KeystoreAead
import com.tachimail.app.core.security.PrefsKeyValueStore
import com.tachimail.app.core.security.TokenVault
import com.tachimail.app.data.db.HistoryDao
import com.tachimail.app.data.db.ReadStateDao
import com.tachimail.app.data.db.TachiDatabase
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import javax.inject.Qualifier
import javax.inject.Singleton

@Qualifier @Retention(AnnotationRetention.RUNTIME) annotation class ApplicationScope

@Module
@InstallIn(SingletonComponent::class)
object DataModule {
    @Provides @Singleton @ApplicationScope
    fun appScope(): CoroutineScope = CoroutineScope(SupervisorJob() + Dispatchers.Default)

    @Provides @Singleton
    fun database(@ApplicationContext c: Context): TachiDatabase =
        Room.databaseBuilder(c, TachiDatabase::class.java, "tachimail.db").build()

    @Provides fun history(db: TachiDatabase): HistoryDao = db.history()
    @Provides fun readState(db: TachiDatabase): ReadStateDao = db.readState()

    @Provides @Singleton
    fun tokenVault(@ApplicationContext c: Context): TokenVault = TokenVault(KeystoreAead() as Aead, PrefsKeyValueStore(c))
}
