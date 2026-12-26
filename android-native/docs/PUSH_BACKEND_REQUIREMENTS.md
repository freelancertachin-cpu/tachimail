# TachiMail native app — push notification status and backend requirements

Status date: December 2026. Branch `native-android/phase-3`. **Real-time background push is NOT implemented**, and it cannot be
implemented inside the app alone. This document says exactly what exists, what needs a server, and what needs provider support.

## 1. Summary table

| Capability | State | Notes |
|---|---|---|
| In-app new-mail alert (snackbar with *Open*) while the app is visible | **Fully implemented** | Silent on first load; respects "Alert when new mail arrives". |
| Local notification channels (new mail, expiry) | **Fully implemented** | `NotificationChannels`. |
| Periodic background check → local notification | **Implemented, opt-in, not real-time** | WorkManager, minimum interval 15 min; Android decides when it runs (Doze, battery saver, standby buckets can delay it much longer). Off by default. |
| Expiry reminder ~5 min before the address expires | **Implemented, best effort** | One WorkManager job; may be delivered late. Not scheduled if less than 5 min remain. |
| Notification privacy levels (minimal / sender / subject) | **Fully implemented** | Lock screen always shows the generic text. A message body or a detected code is never put in a notification. |
| FCM client: token capture, content-free wake-up handling, optional device registration | **Implemented (client side only)** | Active only if the build contains the owner's own `google-services.json`. Without it, none of this runs and the UI says so. |
| Server that watches inboxes and sends FCM wake-ups | **NOT BUILT — requires a backend** | See section 4. |
| Provider-side push (webhook / SSE / push to apps) | **NOT VERIFIED — requires provider support** | See section 3. |

## 2. What is implemented in the app (all under `android-native/`)

* `push/BackgroundChecker.kt` — one check of the active inbox. Rules (unit-tested): disabled unless "Alert when new mail arrives" is on and
  either the periodic check is enabled or the check was triggered by an FCM wake-up; silent while the UI is visible; first run for an inbox
  only records a baseline; mail already shown in the app or already marked read is never announced; transient errors retry,
  gone/not-found/malformed stop.
* `push/ForegroundSeenRecorder.kt` — while the app is visible everything on screen counts as seen (stored as SHA-256 keys, no content).
* `push/BackgroundWork.kt` — `MailCheckWorker` (periodic and wake-up variants), `ExpiryAlertWorker`, `BackgroundScheduler`
  (keeps WorkManager in step with session + settings, using the pure, unit-tested `ScheduleDecision`).
* `push/MailNotifier.kt` + `NotificationContent.kt` — notification text from the user's detail level; several new messages collapse to a count.
* `push/TachiMessagingService.kt` — accepts only a data message `{"type":"wake","v":"1"}`; all other keys are ignored and nothing in the
  payload is displayed, stored or logged. A valid wake-up enqueues one background check.
* `push/PushRegistration.kt`, `PushBackend.kt` — stores the FCM token in the encrypted vault and, only when
  `-Ptachimail.pushBackendUrl=<url>` is set at build time, POSTs it to the backend (see 4.1).
* `push/PushStatus.kt` — what the Notifications screen reports: `NOT_CONFIGURED` (no `google-services.json`), `NO_PLAY_SERVICES`,
  `NO_BACKEND` (Firebase present, no backend URL), `READY` (device can receive wake-ups; delivery still depends on a server).

The app never displays a fake or simulated notification and the UI never claims real-time delivery.

## 3. Provider capabilities (what is known, what is not)

| Provider | Known from public docs | Push-relevant |
|---|---|---|
| mail.tm | Documents a Mercure server-sent-events stream for new messages. It needs the account's bearer token and keeps a long-lived HTTP connection. | **Possible only while a client holds the connection open.** Android does not let an app keep that connection in the background. A *server* could hold it, but only if the user hands the server their mail.tm token (section 5). |
| GuerrillaMail | Documents the `ajax.php` polling API. | **No push/webhook mechanism documented.** |
| NenzMail | **No public documentation was found.** The app uses only the endpoints and fields visible in the TachiMail website source. | **Unknown.** Whether it offers webhooks or SSE has not been verified. Ask the provider. |

None of this is invented: anything not in the table above is simply unknown. The app has no code that depends on provider push.

## 4. What a TachiMail push backend must do (not built)

Because no provider is verified to push to a third party, instant notifications need a server that **polls or streams the providers on the
user's behalf** and sends a content-free FCM message when something changes.

### 4.1 Proposed device-registration contract (v1 — proposed, not implemented anywhere)

`POST {base}/v1/devices` `Content-Type: application/json`

```json
{"token":"<FCM registration token>","platform":"android","appVersion":"2.0.0-alpha.1","language":"en"}
```
Success: any HTTP 2xx. The client sends nothing else. This client call exists and is unit-tested against a mock server.

### 4.2 Inbox subscription (needed, NOT in the client yet)

To notify about a specific inbox the server must learn the address (and, for mail.tm, the bearer token). The app deliberately does **not**
send these today. Adding it is an owner decision with privacy consequences (section 5) and should only be built once the backend and the
privacy policy exist.

### 4.3 FCM message the server sends

High-priority **data** message (no `notification` block, so the app controls what is shown):

```json
{"message":{"token":"<device token>","android":{"priority":"HIGH"},"data":{"type":"wake","v":"1"}}}
```
The app then performs its normal background check and shows a local notification according to the user's privacy setting.
Never put sender, subject, body or codes in the FCM payload.

### 4.4 Server responsibilities

* Hold the Firebase service-account credential (never in the app or this repo).
* Poll/stream each subscribed inbox at a sensible interval, with back-off and honouring `Retry-After`; stop when the address expires.
* Delete subscriptions on expiry, on FCM `UNREGISTERED`, and on user request.
* Rate-limit and authenticate registrations (an unauthenticated `/v1/devices` can be abused to spam tokens).
* Log no message content. Store as little as possible.

## 5. Privacy and product decisions that belong to the owner

1. **Token custody.** For mail.tm (and possibly NenzMail) a server-side watcher needs the user's provider token. That is a real loss of
   the "everything stays on your device" property currently stated in the app's privacy text. The privacy screen would need updating.
2. **Provider terms.** The owner stated the providers have no fixed usage limits. That is owner information, not verified provider
   documentation. A server polling many inboxes concentrates traffic from one IP range; confirm with each provider that this is acceptable.
3. **Cost/ops.** Running, monitoring and securing the server.
4. **Alternative that needs no server:** keep the opt-in periodic check (already built) and accept non-real-time alerts.

## 6. Enabling FCM in a build (owner steps)

1. Create your own Firebase project; add the Android app `com.tachimail.app` (and `com.tachimail.app.debug` for debug builds).
2. Download `google-services.json` and place it at `android-native/app/google-services.json`. The file is git-ignored; never commit it.
3. Optional: build with `-Ptachimail.pushBackendUrl=https://your-backend.example` once a backend implements section 4.
4. Without step 2 the build works and the Notifications screen reports "not configured".

## 7. Not verified on a device

Delivery timing of WorkManager jobs, notification appearance, runtime-permission flow and FCM delivery have only been exercised by
unit tests (logic) and, where stated in the final report, by CI. They have not been observed on a physical device.
