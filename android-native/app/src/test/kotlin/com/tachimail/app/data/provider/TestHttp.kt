package com.tachimail.app.data.provider

import com.jakewharton.retrofit2.converter.kotlinx.serialization.asConverterFactory
import com.tachimail.app.core.common.Clock
import kotlinx.serialization.json.Json
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.mockwebserver.MockResponse
import okhttp3.mockwebserver.MockWebServer
import retrofit2.Retrofit
import java.util.concurrent.TimeUnit

class FixedClock(var t: Long = 1_700_000_000_000L) : Clock { override fun now() = t }

inline fun <reified T> MockWebServer.api(): T = Retrofit.Builder()
    .baseUrl(url("/"))
    .client(OkHttpClient.Builder().callTimeout(5, TimeUnit.SECONDS).build())
    .addConverterFactory(Json { ignoreUnknownKeys = true; isLenient = true }.asConverterFactory("application/json".toMediaType()))
    .build().create(T::class.java)

fun json(body: String, code: Int = 200) = MockResponse().setResponseCode(code).setHeader("Content-Type", "application/json").setBody(body)
fun status(code: Int) = MockResponse().setResponseCode(code)

suspend inline fun expectKind(kind: ErrorKind, crossinline block: suspend () -> Unit) {
    val e = runCatching { block() }.exceptionOrNull()
    com.google.common.truth.Truth.assertThat(e).isInstanceOf(MailException::class.java)
    com.google.common.truth.Truth.assertThat((e as MailException).kind).isEqualTo(kind)
}
