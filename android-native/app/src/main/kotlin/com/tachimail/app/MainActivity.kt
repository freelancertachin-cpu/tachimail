package com.tachimail.app

import android.graphics.Color
import android.os.Bundle
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.Surface
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.lifecycleScope
import androidx.lifecycle.repeatOnLifecycle
import kotlinx.coroutines.launch
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import com.tachimail.app.core.designsystem.TachiMailTheme
import com.tachimail.app.core.designsystem.resolveDarkTheme
import com.tachimail.app.core.i18n.LocaleManager
import com.tachimail.app.navigation.AppNavHost
import dagger.hilt.android.AndroidEntryPoint

@AndroidEntryPoint
class MainActivity : AppCompatActivity() {
    private val vm: MainViewModel by viewModels()

    override fun onStart() { super.onStart(); com.tachimail.app.push.AppVisibility.visible = true }
    override fun onStop() { com.tachimail.app.push.AppVisibility.visible = false; super.onStop() }

    override fun onCreate(savedInstanceState: Bundle?) {
        val splash = installSplashScreen()
        super.onCreate(savedInstanceState)
        // Hold the system splash only until settings are read (never on the network).
        splash.setKeepOnScreenCondition { vm.settings.value == null }

        // Foreground-only polling: runs while the activity is STARTED, stops the moment it is not.
        lifecycleScope.launch { repeatOnLifecycle(Lifecycle.State.STARTED) { vm.poll() } }

        setContent {
            val settings by vm.settings.collectAsState()
            val s = settings ?: return@setContent
            LaunchedEffect(s.language) { if (LocaleManager.current() != s.language) LocaleManager.apply(s.language) }
            TachiMailTheme(mode = s.themeMode) {
                val dark = resolveDarkTheme(s.themeMode)
                DisposableEffect(dark) {
                    enableEdgeToEdge(
                        statusBarStyle = SystemBarStyle.auto(Color.TRANSPARENT, Color.TRANSPARENT) { dark },
                        navigationBarStyle = SystemBarStyle.auto(Color.TRANSPARENT, Color.TRANSPARENT) { dark },
                    )
                    onDispose { }
                }
                Surface(Modifier.fillMaxSize(), color = androidx.compose.material3.MaterialTheme.colorScheme.background) {
                    com.tachimail.app.core.motion.ProvideMotion { AppNavHost(startWithSetup = !s.onboardingDone) }
                }
            }
        }
    }
}
