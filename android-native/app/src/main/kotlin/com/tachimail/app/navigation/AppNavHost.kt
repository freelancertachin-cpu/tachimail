package com.tachimail.app.navigation

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.tachimail.app.feature.about.AboutScreen
import com.tachimail.app.feature.notifications.NotificationSettingsScreen
import com.tachimail.app.feature.privacy.PrivacyScreen
import com.tachimail.app.feature.settings.SettingsScreen

@Composable
fun AppNavHost(modifier: Modifier = Modifier) {
    val nav = rememberNavController()
    NavHost(navController = nav, startDestination = SettingsRoute, modifier = modifier) {
        composable<SettingsRoute> {
            SettingsScreen(
                onOpenNotifications = { nav.navigate(NotificationSettingsRoute) },
                onOpenAbout = { nav.navigate(AboutRoute) },
                onOpenPrivacy = { nav.navigate(PrivacyRoute) },
            )
        }
        composable<NotificationSettingsRoute> { NotificationSettingsScreen(onBack = { nav.popBackStack() }) }
        composable<AboutRoute> { AboutScreen(onBack = { nav.popBackStack() }) }
        composable<PrivacyRoute> { PrivacyScreen(onBack = { nav.popBackStack() }) }
    }
}
