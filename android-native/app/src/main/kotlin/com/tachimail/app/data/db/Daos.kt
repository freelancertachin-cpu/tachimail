package com.tachimail.app.data.db

import androidx.room.Dao
import androidx.room.Database
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.RoomDatabase
import kotlinx.coroutines.flow.Flow

@Dao
interface HistoryDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE) suspend fun upsert(e: AddressHistoryEntity)
    @Query("SELECT * FROM address_history ORDER BY createdAt DESC") fun observeAll(): Flow<List<AddressHistoryEntity>>
    @Query("SELECT * FROM address_history WHERE address = :address AND provider = :provider LIMIT 1")
    suspend fun find(address: String, provider: String): AddressHistoryEntity?
    @Query("UPDATE address_history SET lastOpenedAt = :t WHERE address = :address AND provider = :provider")
    suspend fun touch(address: String, provider: String, t: Long)
    @Query("DELETE FROM address_history WHERE id NOT IN (SELECT id FROM address_history ORDER BY createdAt DESC LIMIT :keep)")
    suspend fun trim(keep: Int)
    @Query("SELECT * FROM address_history") suspend fun all(): List<AddressHistoryEntity>
    @Query("DELETE FROM address_history WHERE address = :address AND provider = :provider") suspend fun delete(address: String, provider: String)
    @Query("DELETE FROM address_history") suspend fun clear()
}

@Dao
interface ReadStateDao {
    @Insert(onConflict = OnConflictStrategy.REPLACE) suspend fun mark(e: ReadStateEntity)
    @Query("SELECT messageKey FROM read_state WHERE inboxKey = :inboxKey") fun observeKeys(inboxKey: String): Flow<List<String>>
    @Query("DELETE FROM read_state WHERE inboxKey = :inboxKey") suspend fun deleteForInbox(inboxKey: String)
    @Query("DELETE FROM read_state") suspend fun clear()
}

@Database(entities = [AddressHistoryEntity::class, ReadStateEntity::class], version = 1, exportSchema = true)
abstract class TachiDatabase : RoomDatabase() {
    abstract fun history(): HistoryDao
    abstract fun readState(): ReadStateDao
}
