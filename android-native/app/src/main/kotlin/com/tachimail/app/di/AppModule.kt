package com.tachimail.app.di

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.preferencesDataStore
import com.tachimail.app.core.common.Clock
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.components.SingletonComponent
import javax.inject.Singleton

private val Context.settingsDataStore: DataStore<Preferences> by preferencesDataStore(name = "tachimail_settings")

@Module
@InstallIn(SingletonComponent::class)
object AppModule {
    @Provides @Singleton
    fun dataStore(@ApplicationContext c: Context): DataStore<Preferences> = c.settingsDataStore

    @Provides @Singleton
    fun clock(): Clock = Clock.System
}

@Module
@InstallIn(SingletonComponent::class)
abstract class BindingsModule {
    @dagger.Binds abstract fun systemStatus(impl: com.tachimail.app.feature.setup.AndroidSystemStatus): com.tachimail.app.feature.setup.SystemStatus
    @dagger.Binds abstract fun connectivity(impl: com.tachimail.app.data.repo.NetworkMonitor): com.tachimail.app.data.repo.Connectivity
}
