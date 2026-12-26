package com.tachimail.app.i18n

import com.google.common.truth.Truth.assertThat
import org.junit.Test
import org.w3c.dom.Element
import java.io.File
import javax.xml.parsers.DocumentBuilderFactory

/** Every translatable English string must exist in Bengali with the same placeholders. */
class StringResourceParityTest {
    private data class Entry(val kind: String, val args: List<String>)

    private fun load(path: String): Map<String, Entry> {
        val f = File(path)
        require(f.exists()) { "missing ${f.absolutePath}" }
        val doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(f)
        val out = linkedMapOf<String, Entry>()
        val nodes = doc.documentElement.childNodes
        for (i in 0 until nodes.length) {
            val e = nodes.item(i) as? Element ?: continue
            if (e.getAttribute("translatable") == "false") continue
            val name = e.getAttribute("name")
            val text = e.textContent
            out[name] = Entry(e.tagName, Regex("%(\\d+)\\$[a-z]").findAll(text).map { it.value }.toList().sorted())
        }
        return out
    }

    private val en = load("src/main/res/values/strings.xml")
    private val bn = load("src/main/res/values-bn/strings.xml")

    @Test fun bengaliHasEveryEnglishKey() {
        assertThat(en.keys - bn.keys).isEmpty()
    }

    @Test fun bengaliHasNoOrphanKeys() {
        assertThat(bn.keys - en.keys).isEmpty()
    }

    @Test fun placeholdersMatch() {
        val bad = en.filter { (k, v) -> bn[k]?.args != v.args }.keys
        assertThat(bad).isEmpty()
    }

    @Test fun resourceKindsMatch() {
        val bad = en.filter { (k, v) -> bn[k]?.kind != v.kind }.keys
        assertThat(bad).isEmpty()
    }

    @Test fun noLatinLeakageInBengaliProse() {
        // Brand and provider names are allowed; any other long Latin word run in bn is suspicious.
        val allowed = setOf("TachiMail", "NenzMail", "mail", "tm", "GuerrillaMail", "Firebase", "Google", "Play", "services",
            "Inter", "SIL", "Open", "Font", "License", "Jsoup", "OkHttp", "Retrofit", "Jetpack", "Compose", "Material", "Room", "Hilt",
            "kotlinx", "http", "tachimail", "web", "app", "English", "IP")
        val bnFile = File("src/main/res/values-bn/strings.xml").readText()
        val bad = Regex("[A-Za-z]{4,}").findAll(bnFile.replace(Regex("<[^>]+>"), " ").replace(Regex("%\\d\\$[a-z]"), " "))
            .map { it.value }.filter { it !in allowed && it !in setOf("string", "plurals", "item", "name", "quantity", "resources", "version", "encoding", "other", "nav", "common", "splash", "home", "create", "inbox", "reader", "link", "history", "notif", "settings", "about", "privacy", "err", "cd") }
            .toSet()
        assertThat(bad).isEmpty()
    }
}
