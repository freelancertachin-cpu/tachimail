# tachimail
TachiMail - Smart Temporary Email Platform

## Repository layout

| Path | What it is |
|---|---|
| `public/` | The deployed website (Firebase Hosting). Routes: `/`, `/about/`, `/services/`, `/faq/`, `/contact/`, `/privacy/`, `/terms/`, plus `404.html`. Generated, see below. |
| `firebase.json`, `.firebaserc` | Hosting config (`public` directory, trailing slashes, redirects, cache headers). Project: `tachimail`. |
| `app/`, `build.gradle`, `settings.gradle` | Android WebView app (loads `https://tachimail.web.app/#/home`). |
| `.github/workflows/` | `android-apk.yml` (APK build), `firebase-hosting-*.yml` (deploy on merge to `main`, preview on PR). |
| `tools/seo-build/` | Build scripts, tests and the single-file source (`source-index.html`) that `public/` is generated from. |
| `docs/SEO-REPORT.md` | SEO architecture, test results and remaining manual steps. |
| `legacy/`, `TachiMail.html` | Previous single-file site, kept for reference. Not deployed. |

## Deploying the website

Merging to `main` deploys `public/` through the existing GitHub Action. Manually: `firebase deploy --only hosting`.
`public/` is generated: edit `tools/seo-build/source-index.html` and rebuild (see `tools/seo-build/README.txt`), do not hand-edit the hashed files in `public/assets/`.
