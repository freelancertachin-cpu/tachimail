# Firebase, login and push status (audit of the repository, Dec 2026)

Only what the repository shows is claimed. Nothing below was verified against the live Firebase console.

| Area | Status | Evidence |
|---|---|---|
| Firebase Hosting (website) | Used by the website only | root `firebase.json`, `.firebaserc` (project `tachimail`), hosting workflows |
| Android app registered in Firebase | **Unknown / not in repo** | no `google-services.json` committed (git-ignored by design) |
| Firebase Auth (Google / email sign-in) | **Not implemented** | no Auth dependency or code in `android-native/` |
| Firestore and security rules | **Not implemented** | no Firestore dependency, no rules file anywhere |
| Firebase Messaging client | Implemented, **inactive without config** | `push/*`, `BuildConfig.FIREBASE_CONFIGURED` is true only when `google-services.json` exists at build time |
| FCM token registration | Coded, needs a backend URL | `PushRegistration`, `PushBackendClient`, gradle property `tachimail.pushBackendUrl` |
| Push backend | **Does not exist** | see `PUSH_BACKEND_REQUIREMENTS.md` |
| Real end-to-end push delivery | **Not tested** | no backend, no physical device run |

Login is not required to create or use an inbox, and no account system was invented. A temporary address is not a TachiMail account email. An optional account feature would first need an approved purpose, backend, privacy policy and security rules.

Background behaviour today is WorkManager periodic checking: Android decides timing, so it is not real-time. FCM payloads must never contain email content or OTP codes.

## Owner actions to enable push
1. Register the Android app (`com.tachimail.app`, debug `.debug`) in the Firebase project and supply `google-services.json` at build time.
2. Approve and deploy a push backend per `PUSH_BACKEND_REQUIREMENTS.md`.
3. Test on a real device.
