package com.tachimail.app.navigation

import kotlinx.serialization.Serializable

@Serializable data object HomeRoute
@Serializable data object InboxRoute
@Serializable data object HistoryRoute
@Serializable data object SettingsRoute
@Serializable data object NotificationSettingsRoute
@Serializable data object AboutRoute
@Serializable data object PrivacyRoute
@Serializable data class ReaderRoute(val messageId: String)
@Serializable data class SetupRoute(val firstRun: Boolean = false)
@Serializable data object ManagerRoute
