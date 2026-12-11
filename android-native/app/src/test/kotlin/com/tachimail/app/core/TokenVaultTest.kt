package com.tachimail.app.core

import com.google.common.truth.Truth.assertThat
import com.tachimail.app.core.security.Aead
import com.tachimail.app.core.security.KeyValueStore
import com.tachimail.app.core.security.TokenVault
import org.junit.Test
import java.security.SecureRandom
import javax.crypto.Cipher
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.SecretKeySpec

/** Software AES-GCM with the same blob layout as KeystoreAead (iv || ciphertext). The Android Keystore itself is NOT exercised here. */
class SoftAead : Aead {
    private val key = SecretKeySpec(ByteArray(32).also { SecureRandom().nextBytes(it) }, "AES")
    override fun encrypt(plain: ByteArray, aad: ByteArray): ByteArray {
        val c = Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.ENCRYPT_MODE, key); updateAAD(aad) }
        return c.iv + c.doFinal(plain)
    }
    override fun decrypt(blob: ByteArray, aad: ByteArray): ByteArray {
        val c = Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.DECRYPT_MODE, key, GCMParameterSpec(128, blob, 0, 12)); updateAAD(aad) }
        return c.doFinal(blob, 12, blob.size - 12)
    }
}

class MemKv : KeyValueStore {
    val m = linkedMapOf<String, String>()
    override fun get(k: String) = m[k]
    override fun put(k: String, v: String) { m[k] = v }
    override fun remove(k: String) { m.remove(k) }
    override fun clear() = m.clear()
}

class TokenVaultTest {
    private val kv = MemKv()
    private val vault = TokenVault(SoftAead(), kv)

    @Test fun roundTripAndNoPlaintextAtRest() {
        vault.put("MAILTM|a@b.c", "super-secret-token")
        assertThat(vault.get("MAILTM|a@b.c")).isEqualTo("super-secret-token")
        assertThat(kv.m.values.joinToString()).doesNotContain("super-secret-token")
    }

    @Test fun blobCannotBeSwappedBetweenKeys() {
        vault.put("MAILTM|a@b.c", "tokenA")
        kv.m["MAILTM|other@b.c"] = kv.m["MAILTM|a@b.c"]!!
        assertThat(vault.get("MAILTM|other@b.c")).isNull()
        assertThat(kv.m).doesNotContainKey("MAILTM|other@b.c")
    }

    @Test fun corruptedBlobIsTreatedAsLostNotACrash() {
        vault.put("k", "v")
        kv.m["k"] = "zz-not-hex"
        assertThat(vault.get("k")).isNull()
        kv.m["k2"] = "abcd"
        assertThat(vault.get("k2")).isNull()
    }

    @Test fun removeAndClear() {
        vault.put("a", "1"); vault.put("b", "2")
        vault.remove("a")
        assertThat(vault.get("a")).isNull(); assertThat(vault.get("b")).isEqualTo("2")
        vault.clear()
        assertThat(vault.get("b")).isNull()
    }

    @Test fun missingKeyIsNull() { assertThat(vault.get("nope")).isNull() }
}
