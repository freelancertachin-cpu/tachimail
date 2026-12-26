package com.tachimail.app.data.provider

import kotlinx.serialization.SerializationException
import java.io.IOException
import java.net.SocketTimeoutException
import java.net.UnknownHostException

/** Maps anything a provider call can throw into the closed error taxonomy. */
fun mapUnexpected(e: Throwable): ErrorKind = when (e) {
    is MailException -> e.kind
    is retrofit2.HttpException -> kindForStatus(e.code())
    is SerializationException, is IllegalArgumentException -> ErrorKind.MALFORMED
    is UnknownHostException, is SocketTimeoutException, is IOException -> ErrorKind.NETWORK
    else -> ErrorKind.UNKNOWN
}

/** Normalises any throwable to MailException (used at repository boundaries). */
fun Throwable.toMailException(): MailException = this as? MailException
    ?: MailException(mapUnexpected(this), (this as? retrofit2.HttpException)?.code(), cause = this)
