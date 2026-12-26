package com.tachimail.app.feature.reader

import androidx.lifecycle.SavedStateHandle
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.navigation.toRoute
import com.tachimail.app.data.prefs.AppSettings
import com.tachimail.app.data.prefs.SettingsRepository
import com.tachimail.app.data.provider.ErrorKind
import com.tachimail.app.data.provider.MailException
import com.tachimail.app.data.provider.MessageBody
import com.tachimail.app.data.repo.InboxRepository
import com.tachimail.app.data.repo.SessionRepository
import com.tachimail.app.domain.extract.Analysis
import com.tachimail.app.domain.extract.MailInput
import com.tachimail.app.domain.extract.OtpExtractor
import com.tachimail.app.domain.reader.HtmlSanitizer
import com.tachimail.app.domain.reader.ReaderHtml
import com.tachimail.app.navigation.ReaderRoute
import dagger.hilt.android.lifecycle.HiltViewModel
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import javax.inject.Inject

data class ReaderMessage(
    val subject: String, val fromName: String, val fromAddress: String, val receivedAtMs: Long,
    val analysis: Analysis,
    /** Sanitised, wrapped-later body HTML for the current image choice; empty when the mail only has text. */
    val bodyHtml: String,
    val plainText: String,
    val remoteImages: Int,
    val allowImages: Boolean,
    val showText: Boolean,
    val truncated: Boolean,
) { val isEmpty: Boolean get() = bodyHtml.isBlank() && plainText.isBlank() }

sealed interface ReaderUi {
    data object Loading : ReaderUi
    data class Failed(val kind: ErrorKind) : ReaderUi
    data class Ready(val message: ReaderMessage) : ReaderUi
}

@HiltViewModel
class ReaderViewModel @Inject constructor(
    savedState: SavedStateHandle,
    private val session: SessionRepository,
    private val inbox: InboxRepository,
    settingsRepository: SettingsRepository,
) : ViewModel() {
    private val messageId: String = savedState.toRoute<ReaderRoute>().messageId

    val settings: StateFlow<AppSettings> = settingsRepository.settings.stateIn(viewModelScope, SharingStarted.Eagerly, AppSettings())

    private val _ui = MutableStateFlow<ReaderUi>(ReaderUi.Loading)
    val ui: StateFlow<ReaderUi> = _ui.asStateFlow()

    // Raw body lives only in this ViewModel's memory (never stored) so images/text toggles can re-render.
    private var body: MessageBody? = null

    init { load() }

    fun load() {
        _ui.value = ReaderUi.Loading
        viewModelScope.launch {
            val ib = session.state.value.activeInbox
            val summary = inbox.state.value.messages.firstOrNull { it.id == messageId }
            if (ib == null || summary == null) { _ui.value = ReaderUi.Failed(ErrorKind.NOT_FOUND); return@launch }
            try {
                val b = inbox.loadBody(ib, messageId)
                body = b
                val s = summary.summary
                val analysis = withContext(Dispatchers.Default) {
                    OtpExtractor.analyze(MailInput(s.subject, b.html, b.text, s.fromAddress, s.fromName, summary.receivedAtMs))
                }
                _ui.value = ReaderUi.Ready(render(s.subject, s.fromName, s.fromAddress, summary.receivedAtMs, analysis, allowImages = false, showText = false))
                inbox.markRead(ib, messageId)
            } catch (e: CancellationException) { throw e }
            catch (e: MailException) { _ui.value = ReaderUi.Failed(e.kind) }
            catch (e: Exception) { _ui.value = ReaderUi.Failed(ErrorKind.UNKNOWN) }
        }
    }

    fun setAllowImages(allow: Boolean) = rerender { it.copy(allowImages = allow) }
    fun setShowText(show: Boolean) = rerender { it.copy(showText = show) }

    private fun rerender(change: (ReaderMessage) -> ReaderMessage) {
        val cur = (_ui.value as? ReaderUi.Ready)?.message ?: return
        val n = change(cur)
        viewModelScope.launch {
            _ui.value = ReaderUi.Ready(render(n.subject, n.fromName, n.fromAddress, n.receivedAtMs, n.analysis, n.allowImages, n.showText))
        }
    }

    private suspend fun render(subject: String, fromName: String, fromAddress: String, at: Long, a: Analysis, allowImages: Boolean, showText: Boolean): ReaderMessage {
        val b = body ?: MessageBody(null, null)
        return withContext(Dispatchers.Default) {
            val html = b.html.orEmpty()
            if (html.isNotBlank()) {
                val r = HtmlSanitizer.sanitize(html, allowImages)
                val text = HtmlSanitizer.toPlainText(html)
                ReaderMessage(subject, fromName, fromAddress, at, a, r.html, text, r.remoteImageCount, allowImages, showText, r.truncated)
            } else {
                val t = b.text.orEmpty()
                ReaderMessage(subject, fromName, fromAddress, at, a, if (t.isBlank()) "" else ReaderHtml.textToHtml(t), t.trim(), 0, allowImages, showText, false)
            }
        }
    }
}
