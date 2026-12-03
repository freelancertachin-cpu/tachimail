package com.tachimail.app.data.repo

import android.content.Context
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.net.NetworkRequest
import dagger.hilt.android.qualifiers.ApplicationContext
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.flow.distinctUntilChanged
import javax.inject.Inject
import javax.inject.Singleton

interface Connectivity {
    fun isOnline(): Boolean
    fun changes(): Flow<Boolean>
}

@Singleton
class NetworkMonitor @Inject constructor(@ApplicationContext private val ctx: Context) : Connectivity {
    private val cm get() = ctx.getSystemService(ConnectivityManager::class.java)

    override fun isOnline(): Boolean {
        val m = cm ?: return true
        val caps = m.getNetworkCapabilities(m.activeNetwork ?: return false) ?: return false
        return caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }

    override fun changes(): Flow<Boolean> = callbackFlow {
        val m = cm
        if (m == null) { trySend(true); close(); return@callbackFlow }
        val cb = object : ConnectivityManager.NetworkCallback() {
            override fun onAvailable(network: Network) { trySend(true) }
            override fun onLost(network: Network) { trySend(isOnline()) }
        }
        m.registerNetworkCallback(NetworkRequest.Builder().addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET).build(), cb)
        trySend(isOnline())
        awaitClose { runCatching { m.unregisterNetworkCallback(cb) } }
    }.distinctUntilChanged()
}
