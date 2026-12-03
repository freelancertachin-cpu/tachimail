package com.tachimail.app.di

import com.jakewharton.retrofit2.converter.kotlinx.serialization.asConverterFactory
import com.tachimail.app.BuildConfig
import com.tachimail.app.core.common.Clock
import com.tachimail.app.data.provider.MailProvider
import com.tachimail.app.data.provider.ProviderChain
import com.tachimail.app.data.provider.guerrilla.GuerrillaApi
import com.tachimail.app.data.provider.guerrilla.GuerrillaProvider
import com.tachimail.app.data.provider.mailtm.MailTmApi
import com.tachimail.app.data.provider.mailtm.MailTmProvider
import com.tachimail.app.data.provider.nenz.NenzApi
import com.tachimail.app.data.provider.nenz.NenzMailProvider
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.components.SingletonComponent
import kotlinx.serialization.json.Json
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import retrofit2.Retrofit
import java.util.concurrent.TimeUnit
import javax.inject.Singleton

object Endpoints {
    const val NENZ = "https://api.nenzmail.com/"
    const val MAILTM = "https://api.mail.tm/"
    const val GUERRILLA = "https://api.guerrillamail.com/"
}

@Module
@InstallIn(SingletonComponent::class)
object NetworkModule {
    @Provides @Singleton
    fun json(): Json = Json { ignoreUnknownKeys = true; isLenient = true }

    @Provides @Singleton
    fun okHttp(): OkHttpClient = OkHttpClient.Builder()
        .connectTimeout(5, TimeUnit.SECONDS)
        .readTimeout(12, TimeUnit.SECONDS)
        .callTimeout(12, TimeUnit.SECONDS) // matches the website's 12 s request budget
        .addInterceptor { chain ->
            chain.proceed(chain.request().newBuilder().header("User-Agent", "TachiMail-Android/${BuildConfig.VERSION_NAME}").build())
        }
        // Deliberately NO logging interceptor: bodies/addresses/tokens must never reach logs.
        .build()

    private fun retrofit(base: String, client: OkHttpClient, json: Json) = Retrofit.Builder()
        .baseUrl(base).client(client)
        .addConverterFactory(json.asConverterFactory("application/json".toMediaType()))
        .build()

    @Provides @Singleton
    fun providerChain(client: OkHttpClient, json: Json, clock: Clock): ProviderChain {
        val providers: List<MailProvider> = listOf( // owner-mandated priority order
            NenzMailProvider(retrofit(Endpoints.NENZ, client, json).create(NenzApi::class.java), clock),
            MailTmProvider(retrofit(Endpoints.MAILTM, client, json).create(MailTmApi::class.java), clock),
            GuerrillaProvider(retrofit(Endpoints.GUERRILLA, client, json).create(GuerrillaApi::class.java), clock),
        )
        return ProviderChain(providers, clock)
    }
}
