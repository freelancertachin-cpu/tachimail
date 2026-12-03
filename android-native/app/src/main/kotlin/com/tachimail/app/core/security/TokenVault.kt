package com.tachimail.app.core.security

import android.content.Context
import android.os.Build
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.security.keystore.StrongBoxUnavailableException
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/** Authenticated encryption; the associated data binds each blob to its vault key so blobs cannot be swapped. */
interface Aead {
    fun encrypt(plain: ByteArray, aad: ByteArray): ByteArray
    fun decrypt(blob: ByteArray, aad: ByteArray): ByteArray
}

/** AES-256-GCM key held in the Android Keystore (non-exportable; StrongBox when available). */
class KeystoreAead(private val alias: String = "tachimail_token_key") : Aead {
    private fun key(): SecretKey {
        val ks = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        (ks.getKey(alias, null) as? SecretKey)?.let { return it }
        fun generate(strongBox: Boolean): SecretKey {
            val spec = KeyGenParameterSpec.Builder(alias, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setKeySize(256)
                .setRandomizedEncryptionRequired(true)
                // Deliberately NOT setUnlockedDeviceRequired: background fetches after a push must keep working.
                .apply { if (strongBox && Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) setIsStrongBoxBacked(true) }
                .build()
            return KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore").apply { init(spec) }.generateKey()
        }
        return try { generate(true) } catch (e: StrongBoxUnavailableException) { generate(false) } catch (e: Exception) { generate(false) }
    }

    override fun encrypt(plain: ByteArray, aad: ByteArray): ByteArray {
        val c = Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.ENCRYPT_MODE, key()); updateAAD(aad) }
        return c.iv + c.doFinal(plain)
    }

    override fun decrypt(blob: ByteArray, aad: ByteArray): ByteArray {
        require(blob.size > 12 + 16) { "blob too short" }
        val c = Cipher.getInstance("AES/GCM/NoPadding").apply {
            init(Cipher.DECRYPT_MODE, key(), GCMParameterSpec(128, blob, 0, 12)); updateAAD(aad)
        }
        return c.doFinal(blob, 12, blob.size - 12)
    }
}

interface KeyValueStore {
    fun get(k: String): String?
    fun put(k: String, v: String)
    fun remove(k: String)
    fun clear()
}

class PrefsKeyValueStore(context: Context, name: String = "tm_vault") : KeyValueStore {
    private val p = context.getSharedPreferences(name, Context.MODE_PRIVATE)
    override fun get(k: String) = p.getString(k, null)
    override fun put(k: String, v: String) { p.edit().putString(k, v).apply() }
    override fun remove(k: String) { p.edit().remove(k).apply() }
    override fun clear() { p.edit().clear().apply() }
}

/**
 * Stores provider session tokens encrypted at rest. A token that cannot be decrypted (corrupted key,
 * restored data) is treated as lost and removed: the inbox becomes unreachable, never a crash loop.
 */
class TokenVault(private val aead: Aead, private val kv: KeyValueStore) {
    fun put(key: String, token: String) {
        val blob = aead.encrypt(token.toByteArray(Charsets.UTF_8), key.toByteArray(Charsets.UTF_8))
        kv.put(key, blob.toHex())
    }

    fun get(key: String): String? {
        val raw = kv.get(key) ?: return null
        return try {
            String(aead.decrypt(raw.fromHex(), key.toByteArray(Charsets.UTF_8)), Charsets.UTF_8)
        } catch (e: Exception) {
            kv.remove(key); null
        }
    }

    fun remove(key: String) = kv.remove(key)
    fun clear() = kv.clear()

    companion object { fun keyFor(provider: String, address: String) = "$provider|$address" }
}

internal fun ByteArray.toHex(): String = joinToString("") { "%02x".format(it) }
internal fun String.fromHex(): ByteArray {
    require(length % 2 == 0) { "odd hex length" }
    return ByteArray(length / 2) { substring(it * 2, it * 2 + 2).toInt(16).toByte() }
}
