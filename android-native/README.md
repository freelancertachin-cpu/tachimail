# TachiMail native Android app (Kotlin, Jetpack Compose, Material 3)

A fully native Android client for TachiMail's temporary inboxes. It lives entirely in this folder and is **independent of the website,
Firebase Hosting and the existing WebView app in `app/`**: nothing outside `android-native/` (except `.github/workflows/android-native.yml`)
is touched by this project. Status: **alpha, not released, not signed, not deployed.**

## Feature status

| Area | Status |
|---|---|
| Create / refresh / read inbox; copy address; expiry countdown and expired state | Implemented (unit-tested; not run on a device) |
| Providers: NenzMail → mail.tm → GuerrillaMail, fallback at creation, circuit breaker, tolerant parsing | Implemented. NenzMail behaviour is derived from the website source only (**unverified against the live service**) |
| Safe reader: allow-list HTML sanitiser, JavaScript off, no bridge, network blocked, remote images opt-in per message, link confirmation dialog, view-as-text, optional `FLAG_SECURE` | Implemented; sanitiser/policies unit-tested with a hostile corpus; WebView itself not exercised on a device |
| OTP / link detection (`otp-parser-v1`) | Kotlin port of the website extractor, **checked against the real website JS** (golden file generated in headless Chromium) |
| Code badges, "With code" filter, mask codes, sensitive clipboard with 60 s auto-clear | Implemented |
| Recent addresses (max 5) and read history | Implemented (Room; hashed message keys, no content) |
| Encrypted token storage (Android Keystore AES-GCM) | Implemented (Keystore path not exercised by JVM tests; a software AEAD is) |
| English and Bengali, light/dark/system theme | Implemented. **Bengali text was written by the developer and needs native-speaker review** |
| Local notifications (in-app, optional periodic background check, expiry reminder) | Implemented, **not real-time** |
| Real-time push | **Not implemented.** Needs a backend and provider support: see `docs/PUSH_BACKEND_REQUIREMENTS.md` |

## First launch, setup and Email Manager
- First launch plays the logo intro (skipped when Android animations are off), then the Setup Center: app cards plus real permission cards. Setup is reachable later from Settings.
- Permission state is always read from Android (never stored); only onboarding completion and preferences persist.
- The Email Manager creates, switches and removes locally remembered temporary addresses. Details of Firebase/login: `docs/FIREBASE_AND_ACCOUNT_STATUS.md`.
- Releases: manual workflow `android-native-release.yml`, signed only with owner-provided secrets (`TACHIMAIL_KEYSTORE_BASE64`, `TACHIMAIL_KEYSTORE_PASSWORD`, `TACHIMAIL_KEY_ALIAS`, `TACHIMAIL_KEY_PASSWORD`); it refuses to run without them.

## Build

Requirements: JDK 17, Android SDK 35, Gradle 8.9. **There is no Gradle wrapper in the repo** (it could not be generated in the
environment this was written in); run `gradle wrapper --gradle-version 8.9` once if you want one. CI installs Gradle 8.9 itself.

```
cd android-native
gradle :app:testDebugUnitTest      # unit tests
gradle :app:lintDebug              # Android lint
gradle :app:assembleDebug          # debug APK (applicationId com.tachimail.app.debug)
gradle :app:assembleRelease        # R8-minified; UNSIGNED unless the signing env vars below are set
```

* **Signing:** release signing reads `TACHIMAIL_KEYSTORE_FILE`, `TACHIMAIL_KEYSTORE_PASSWORD`, `TACHIMAIL_KEY_ALIAS`, `TACHIMAIL_KEY_PASSWORD`
  from the environment only. No key material is committed or used by CI.
* **Firebase (optional):** put your own `google-services.json` in `app/` (git-ignored). Optional backend URL: `-Ptachimail.pushBackendUrl=…`.
* `applicationId` is `com.tachimail.app` (the owner confirmed no earlier APK was ever distributed). `versionCode` 20000 is above the WebView app's.
* Distribution is direct APK only; no Play Store setup is included.

## CI

`.github/workflows/android-native.yml` runs only for pushes to `native-android/**` branches that touch `android-native/**` (or manually):
unit tests with a per-class summary, lint, `assembleDebug`, unsigned `assembleRelease`. It has `contents: read`, uses no secrets and never
deploys. It does not run on `main`.

## Tests

* JVM unit tests under `app/src/test` (Truth, Turbine, MockWebServer, coroutines-test): provider contract tests, provider chain, session,
  inbox/polling/backoff, expiry, offline and error handling, token vault, settings, string parity (EN/BN), colour contrast, extractor
  parity, sanitiser/link/request policies, insight store, notification content, scheduling and background checker, push contract.
* Provider fixtures are **derived from the website code and the mail.tm / GuerrillaMail documentation, not captured from live services.**
* **Extractor parity:** `tools/gen_otp_golden.js` runs the real website extractor (`tools/seo-build/source-index.html`, `SMARTOTP` block)
  in headless Chromium over `tools/otp_corpus.js` and writes `app/src/test/resources/golden/otp_golden.json`; `OtpParityTest` asserts the
  Kotlin port gives identical results. Regenerate with `cd android-native && node tools/gen_otp_golden.js` (needs `playwright`).
* No Compose UI, screenshot or instrumented tests are included unless the final report says CI ran them.

## Layout

```
app/src/main/kotlin/com/tachimail/app/
  core/        design system, i18n, security (TokenVault), utils
  data/        provider/ (interface + 3 providers + chain), repo/ (session, inbox, insights), db/ (Room), prefs/
  domain/      extract/ (OTP + link port), reader/ (sanitiser, link & request policy), session/, polling/
  feature/     home, inbox, reader, history, settings, notifications, about, privacy
  push/        notification content, background checker/work, FCM client
  navigation/  routes and nav host
docs/          PUSH_BACKEND_REQUIREMENTS.md
tools/         golden-file generator for extractor parity
```

## Security model (short)

* Email HTML is untrusted. It is sanitised with an allow-list, wrapped with a strict CSP, and shown in a WebView with JavaScript disabled,
  no JavaScript interface, no file/content access, mixed content blocked, and every request filtered (network blocked unless the user loads
  images for that one message). Links never open from the WebView: they go through a confirmation dialog showing the real host and warnings
  (IP address, punycode, user-info, protocol downgrade, deep subdomains, text/URL mismatch). Only `http(s)` and `mailto` can be opened.
* Message bodies are never written to disk. Read state stores SHA-256 hashes only. Tokens are encrypted with a Keystore key. Backups are disabled.
* Notifications never contain message bodies or codes; the lock screen shows generic text.

## Known limitations

* Not run on a device or emulator by the author; layouts (EN/BN × light/dark) and the WebView are unverified visually.
* Library versions were chosen from memory; CI is the first real resolution.
* Bengali uses the system font (no Bengali font is bundled); Inter is bundled for Latin text.
* NenzMail endpoints, expiry (assumed 60 min for mail.tm) and Guerrilla `ip`/`sid_token` behaviour are website-verified only.
* Real-time push does not exist; see the push document.
