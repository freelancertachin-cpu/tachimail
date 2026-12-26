package com.tachimail.app.data.repo

import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.PreferenceDataStoreFactory
import androidx.datastore.preferences.core.Preferences
import com.tachimail.app.core.MemKv
import com.tachimail.app.core.SoftAead
import com.tachimail.app.core.common.Clock
import com.tachimail.app.core.security.TokenVault
import com.tachimail.app.data.db.AddressHistoryEntity
import com.tachimail.app.data.db.HistoryDao
import com.tachimail.app.data.db.ReadStateDao
import com.tachimail.app.data.db.ReadStateEntity
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.InboxHandle
import com.tachimail.app.data.provider.ListResult
import com.tachimail.app.data.provider.MailException
import com.tachimail.app.data.provider.MailProvider
import com.tachimail.app.data.provider.MessageBody
import com.tachimail.app.data.provider.ProviderCapabilities
import com.tachimail.app.data.provider.ProviderChain
import com.tachimail.app.data.provider.ProviderId
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.map
import java.io.File

class FakeHistoryDao : HistoryDao {
    val rows = MutableStateFlow<List<AddressHistoryEntity>>(emptyList())
    private var nextId = 1L
    override suspend fun upsert(e: AddressHistoryEntity) {
        val others = rows.value.filterNot { it.address == e.address && it.provider == e.provider }
        rows.value = others + e.copy(id = nextId++)
    }
    override fun observeAll(): Flow<List<AddressHistoryEntity>> = rows.map { it.sortedByDescending { r -> r.createdAt } }
    override suspend fun find(address: String, provider: String) = rows.value.firstOrNull { it.address == address && it.provider == provider }
    override suspend fun touch(address: String, provider: String, t: Long) {
        rows.value = rows.value.map { if (it.address == address && it.provider == provider) it.copy(lastOpenedAt = t) else it }
    }
    override suspend fun trim(keep: Int) { rows.value = rows.value.sortedByDescending { it.createdAt }.take(keep) }
    override suspend fun all() = rows.value
    override suspend fun delete(address: String, provider: String) { rows.value = rows.value.filterNot { it.address == address && it.provider == provider } }
    override suspend fun clear() { rows.value = emptyList() }
}

class FakeReadStateDao : ReadStateDao {
    val rows = MutableStateFlow<List<ReadStateEntity>>(emptyList())
    override suspend fun mark(e: ReadStateEntity) { rows.value = rows.value.filterNot { it.messageKey == e.messageKey } + e }
    override fun observeKeys(inboxKey: String): Flow<List<String>> = rows.map { l -> l.filter { it.inboxKey == inboxKey }.map { it.messageKey } }
    override suspend fun deleteForInbox(inboxKey: String) { rows.value = rows.value.filterNot { it.inboxKey == inboxKey } }
    override suspend fun clear() { rows.value = emptyList() }
}

class FakeConnectivity(var online: Boolean = true) : Connectivity {
    private val flow = MutableStateFlow(online)
    override fun isOnline() = online
    override fun changes(): Flow<Boolean> = flow
    fun set(v: Boolean) { online = v; flow.value = v }
}

/** Programmable provider: each call pops the next scripted behaviour (the last one repeats). */
class ScriptedProvider(
    override val id: ProviderId,
    val supportsDelete: Boolean = false,
) : MailProvider {
    override val capabilities = ProviderCapabilities(supportsDelete)
    val createScript = ArrayDeque<() -> InboxHandle>()
    val listScript = ArrayDeque<() -> ListResult>()
    var deleted = mutableListOf<String>()
    var listCalls = 0
    override suspend fun createInbox(): InboxHandle = (if (createScript.size > 1) createScript.removeFirst() else createScript.first())()
    override suspend fun listMessages(inbox: InboxHandle): ListResult {
        listCalls++
        return (if (listScript.size > 1) listScript.removeFirst() else listScript.first())()
    }
    override suspend fun fetchMessage(inbox: InboxHandle, messageId: String) = MessageBody("<p>$messageId</p>", messageId)
    override suspend fun deleteInbox(inbox: InboxHandle) { deleted += inbox.address }
}

fun failing(kind: ErrorKind): () -> Nothing = { throw MailException(kind) }

/** Real DataStore on a temp file (plain JVM). */
fun testDataStore(scope: CoroutineScope): DataStore<Preferences> =
    PreferenceDataStoreFactory.create(scope = scope) { File.createTempFile("tmtest", ".preferences_pb").also { it.delete(); it.deleteOnExit() } }

class Env(scope: CoroutineScope, clock: Clock, providers: List<MailProvider>) {
    val ds = testDataStore(scope)
    val settings = SettingsRepository(ds)
    val kv = MemKv()
    val vault = TokenVault(SoftAead(), kv)
    val store = SessionStore(ds, vault)
    val history = FakeHistoryDao()
    val read = FakeReadStateDao()
    val chain = ProviderChain(providers, clock)
    val session = SessionRepository(chain, store, vault, history, read, settings, clock, scope)
}
