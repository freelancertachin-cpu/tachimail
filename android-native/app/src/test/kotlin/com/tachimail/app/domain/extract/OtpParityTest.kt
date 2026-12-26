package com.tachimail.app.domain.extract

import com.google.common.truth.Truth.assertWithMessage
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.longOrNull
import org.junit.Test

/**
 * Parity of [OtpExtractor] with the website's real extractor. The golden file is produced by
 * `tools/gen_otp_golden.js`, which runs the actual JS from tools/seo-build/source-index.html in Chromium.
 */
class OtpParityTest {
    private val cases: List<JsonObject> by lazy {
        val txt = javaClass.classLoader!!.getResource("golden/otp_golden.json")!!.readText()
        Json.parseToJsonElement(txt).jsonArray.map { it.jsonObject }
    }

    private fun s(e: JsonElement?) = if (e == null || e is JsonNull) null else e.jsonPrimitive.contentOrNull
    private fun l(e: JsonElement?) = if (e == null || e is JsonNull) null else e.jsonPrimitive.longOrNull

    private fun run(c: JsonObject): Analysis {
        val i = c.getValue("input").jsonObject
        return OtpExtractor.analyze(MailInput(
            subject = s(i["subject"])!!, html = s(i["html"]), text = s(i["text"]), fromAddress = s(i["from"])!!,
            fromName = s(i["fromName"])!!, receivedAtMs = l(i["receivedAt"])!!,
        ))
    }

    private fun diff(c: JsonObject): List<String> {
        val exp = c.getValue("expected").jsonObject; val got = run(c); val d = ArrayList<String>()
        fun eq(what: String, e: Any?, g: Any?) { if (e != g) d.add("$what: js=$e kotlin=$g") }
        val eo = exp["otp"].takeIf { it != null && it !is JsonNull }?.jsonObject
        eq("otp.present", eo != null, got.otp != null)
        if (eo != null && got.otp != null) {
            val g = got.otp
            eq("otp.code", s(eo["code"]), g.code); eq("otp.display", s(eo["display"]), g.display); eq("otp.type", s(eo["type"]), g.type)
            eq("otp.kind", s(eo["kind"]), g.kind); eq("otp.confidence", l(eo["confidence"]), g.confidence.toLong())
            eq("otp.level", s(eo["level"]), g.level.name.lowercase()); eq("otp.expiresAt", l(eo["expiresAt"]), g.expiresAtMs)
            eq("otp.expiryText", s(eo["expiryText"]), g.expiryText)
        }
        eq("others", (exp["others"] as JsonArray).map { s(it.jsonObject["code"]) + "@" + l(it.jsonObject["confidence"]) },
            got.others.map { it.code + "@" + it.confidence })
        fun link(x: JsonObject) = listOf(s(x["url"]), s(x["type"]), l(x["confidence"]), s(x["host"]), s(x["path"]), s(x["anchor"]),
            (x["warnings"] as JsonArray).map { s(it) }).toString()
        fun link(x: LinkResult) = listOf(x.url, x.type, x.confidence.toLong(), x.host, x.path, x.anchor, x.warnings.map { it.name.lowercase() }).toString()
        val pl = exp["primaryLink"].takeIf { it != null && it !is JsonNull }?.jsonObject
        eq("primaryLink", pl?.let(::link), got.primaryLink?.let { link(it) })
        eq("links", (exp["links"] as JsonArray).map { link(it.jsonObject) }, got.links.map { link(it) })
        val sv = exp.getValue("service").jsonObject
        eq("service", s(sv["name"]) + "|" + s(sv["domain"]), got.service.name + "|" + got.service.domain)
        return d
    }

    @Test fun goldenFileHasTheExpectedCorpus() {
        assertWithMessage("corpus size").that(cases.size).isAtLeast(40)
    }

    @Test fun kotlinMatchesWebsiteJsOnEveryCase() {
        val fails = cases.mapNotNull { c -> diff(c).takeIf { it.isNotEmpty() }?.let { "${s(c["name"])}: ${it.joinToString("; ")}" } }
        assertWithMessage("${fails.size}/${cases.size} cases differ from the website JS:\n" + fails.joinToString("\n")).that(fails).isEmpty()
    }

    @Test fun neverThrowsOnGarbage() {
        val junk = listOf("\u0000\u0001", "<<<<>>>>", "<a href=", "\uD800", "x".repeat(200_000), "<div>".repeat(5000))
        for (j in junk) { OtpExtractor.analyze(MailInput(j, j, j, j, j, 0)) }
    }
}
