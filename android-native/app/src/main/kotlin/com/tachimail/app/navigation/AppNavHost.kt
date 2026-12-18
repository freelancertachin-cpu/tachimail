package com.tachimail.app.navigation

import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.History
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Inbox
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Badge
import androidx.compose.material3.BadgedBox
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarDuration
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.SnackbarResult
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.pluralStringResource
import androidx.compose.ui.res.stringResource
import androidx.hilt.navigation.compose.hiltViewModel
import androidx.navigation.NavDestination.Companion.hasRoute
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.tachimail.app.MainViewModel
import com.tachimail.app.R
import com.tachimail.app.feature.about.AboutScreen
import com.tachimail.app.feature.history.HistoryScreen
import com.tachimail.app.feature.home.HomeScreen
import com.tachimail.app.feature.inbox.InboxScreen
import com.tachimail.app.feature.notifications.NotificationSettingsScreen
import com.tachimail.app.feature.privacy.PrivacyScreen
import com.tachimail.app.feature.reader.ReaderScreen
import com.tachimail.app.feature.settings.SettingsScreen
import kotlin.reflect.KClass

private data class Tab(val route: Any, val cls: KClass<*>, val labelRes: Int, val icon: ImageVector)

private val tabs = listOf(
    Tab(HomeRoute, HomeRoute::class, R.string.nav_home, Icons.Filled.Home),
    Tab(InboxRoute, InboxRoute::class, R.string.nav_inbox, Icons.Filled.Inbox),
    Tab(HistoryRoute, HistoryRoute::class, R.string.nav_history, Icons.Filled.History),
    Tab(SettingsRoute, SettingsRoute::class, R.string.nav_settings, Icons.Filled.Settings),
)

@Composable
fun AppNavHost(modifier: Modifier = Modifier, mainVm: MainViewModel = hiltViewModel()) {
    val nav = rememberNavController()
    val backStack by nav.currentBackStackEntryAsState()
    val dest = backStack?.destination
    val onTopLevel = tabs.any { t -> dest?.hasRoute(t.cls) == true }
    val unread by mainVm.unread.collectAsState()
    val snackbar = remember { SnackbarHostState() }
    val ctx = LocalContext.current

    // In-app alert while the app is visible and new mail arrives.
    LaunchedEffect(Unit) {
        mainVm.newMail.collect { ev ->
            val n = ev.messages.size
            val text = ctx.resources.getQuantityString(R.plurals.snack_new_mail, n, n)
            val r = snackbar.showSnackbar(text, actionLabel = ctx.getString(R.string.snack_open), duration = SnackbarDuration.Short)
            if (r == SnackbarResult.ActionPerformed) nav.navigateTab(InboxRoute)
        }
    }

    Scaffold(
        modifier = modifier,
        snackbarHost = { SnackbarHost(snackbar) },
        bottomBar = {
            if (onTopLevel) NavigationBar {
                tabs.forEach { t ->
                    val selected = dest?.hasRoute(t.cls) == true
                    NavigationBarItem(
                        selected = selected,
                        onClick = { nav.navigateTab(t.route) },
                        icon = {
                            if (t.cls == InboxRoute::class && unread > 0) BadgedBox(badge = { Badge { Text(unread.toString()) } }) { Icon(t.icon, null) }
                            else Icon(t.icon, null)
                        },
                        label = { Text(stringResource(t.labelRes)) },
                    )
                }
            }
        },
    ) { pad ->
        NavHost(navController = nav, startDestination = HomeRoute, modifier = Modifier.padding(pad)) {
            composable<HomeRoute> { HomeScreen(onOpenInbox = { nav.navigateTab(InboxRoute) }) }
            composable<InboxRoute> { InboxScreen(onOpenMessage = { id -> nav.navigate(ReaderRoute(id)) }) }
            composable<ReaderRoute> { ReaderScreen(onBack = { nav.popBackStack() }) }
            composable<HistoryRoute> { HistoryScreen(onOpenInbox = { nav.navigateTab(InboxRoute) }) }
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
}

private fun androidx.navigation.NavController.navigateTab(route: Any) = navigate(route) {
    popUpTo(graph.findStartDestination().id) { saveState = true }
    launchSingleTop = true
    restoreState = true
}
