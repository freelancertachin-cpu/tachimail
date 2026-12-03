package com.tachimail.app.data.db

import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

/** Contains no message content: only the address list the user chose to keep. */
@Entity(tableName = "address_history", indices = [Index(value = ["address", "provider"], unique = true)])
data class AddressHistoryEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val address: String,
    val provider: String,
    val createdAt: Long,
    val expiresAt: Long,
    val expiryAssumed: Boolean,
    val lastOpenedAt: Long,
)

/** messageKey = SHA-256(provider|address|messageId): no subject/sender/body is stored. */
@Entity(tableName = "read_state", indices = [Index("inboxKey")])
data class ReadStateEntity(
    @PrimaryKey val messageKey: String,
    val inboxKey: String,
    val readAt: Long,
)
