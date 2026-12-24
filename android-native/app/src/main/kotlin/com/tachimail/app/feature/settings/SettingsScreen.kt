package com.tachimail.app.feature.settings

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.setValue
import androidx.compose.foundation.layout.padding
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.hilt.navigation.compose.hiltViewModel
import com.tachimail.app.R
import com.tachimail.app.core.designsystem.ChoiceGroup
import com.tachimail.app.core.designsystem.NavRow
import com.tachimail.app.core.designsystem.SectionHeader
import com.tachimail.app.core.designsystem.Space
import com.tachimail.app.core.designsystem.SwitchRow
import com.tachimail.app.core.designsystem.TmCard
import com.tachimail.app.core.designsystem.TmTopBar
import com.tachimail.app.data.prefs.LanguageTag
import com.tachimail.app.data.prefs.ThemeMode

@Composable
fun SettingsScreen(
    onOpenNotifications: () -> Unit,
    onOpenAbout: () -> Unit,
    onOpenPrivacy: () -> Unit,
    onOpenSetup: () -> Unit,
    vm: SettingsViewModel = hiltViewModel(),
) {
    val s by vm.settings.collectAsState()
    var confirmClear by androidx.compose.runtime.remember { androidx.compose.runtime.mutableStateOf(false) }
    val ctx = androidx.compose.ui.platform.LocalContext.current
    val clearedMsg = stringResource(R.string.settings_cleared)
    Scaffold(
        topBar = { TmTopBar(stringResource(R.string.settings_title)) },
        contentWindowInsets = WindowInsets.systemBars,
    ) { pad ->
        Column(
            Modifier
                .padding(pad)
                .verticalScroll(rememberScrollState())
        ) {
            SectionHeader(stringResource(R.string.settings_appearance))
            TmCard {
                SectionHeader(stringResource(R.string.settings_language))
                ChoiceGroup(
                    options = listOf(
                        LanguageTag.SYSTEM to stringResource(R.string.lang_system),
                        LanguageTag.EN to stringResource(R.string.lang_en),
                        LanguageTag.BN to stringResource(R.string.lang_bn),
                    ),
                    selected = s.language, onSelect = vm::setLanguage,
                )
                SectionHeader(stringResource(R.string.settings_theme))
                ChoiceGroup(
                    options = listOf(
                        ThemeMode.SYSTEM to stringResource(R.string.theme_system),
                        ThemeMode.LIGHT to stringResource(R.string.theme_light),
                        ThemeMode.DARK to stringResource(R.string.theme_dark),
                    ),
                    selected = s.themeMode, onSelect = vm::setTheme,
                )
                Spacer(Modifier.height(Space.s))
            }

            SectionHeader(stringResource(R.string.settings_privacy_section))
            TmCard {
                SwitchRow(stringResource(R.string.settings_mask_codes), stringResource(R.string.settings_mask_codes_desc), s.maskCodes, vm::setMaskCodes)
                SwitchRow(stringResource(R.string.settings_keep_history), stringResource(R.string.settings_keep_history_desc), s.keepHistory, vm::setKeepHistory)
                SwitchRow(stringResource(R.string.settings_secure_reader), stringResource(R.string.settings_secure_reader_desc), s.secureReader, vm::setSecureReader)
                SwitchRow(stringResource(R.string.settings_clear_clipboard), stringResource(R.string.settings_clear_clipboard_desc), s.clearClipboard, vm::setClearClipboard)
            }

            SectionHeader(stringResource(R.string.settings_more))
            TmCard {
                NavRow(stringResource(R.string.settings_setup), onOpenSetup, stringResource(R.string.settings_setup_desc))
                NavRow(stringResource(R.string.settings_notifications), onOpenNotifications)
                NavRow(stringResource(R.string.settings_privacy), onOpenPrivacy)
                NavRow(stringResource(R.string.settings_about), onOpenAbout)
            }
            SectionHeader(stringResource(R.string.settings_data))
            TmCard { NavRow(stringResource(R.string.settings_clear_data), { confirmClear = true }, stringResource(R.string.settings_clear_data_desc)) }
            Spacer(Modifier.height(Space.xxl).navigationBarsPadding())
        }
    }
    if (confirmClear) com.tachimail.app.core.designsystem.ConfirmDialog(
        title = stringResource(R.string.settings_clear_data), body = stringResource(R.string.settings_clear_data_confirm),
        confirmLabel = stringResource(R.string.common_clear),
        onConfirm = { vm.clearAllData(); confirmClear = false; android.widget.Toast.makeText(ctx, clearedMsg, android.widget.Toast.LENGTH_SHORT).show() },
        onDismiss = { confirmClear = false },
    )
}
