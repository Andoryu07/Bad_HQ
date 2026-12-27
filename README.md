# Bad HQ

**Lock up your bad habits and watch the clean time pile up.**

Bad HQ is a quit-tracker styled as a containment unit: every habit you quit gets its own
case file, a live clean-time odometer, security levels to climb, and a running total of
the money and time you have taken back.

- 17 premade habits (smoking, vaping, alcohol, sugar, social media, gaming, gambling...)
  with their own icons and colours, plus fully custom ones
- When booking a habit it asks how many times a week you do it, and how much money and
  time it costs you a week, then shows what a clean year is worth
- Live clock down to the second, 13 milestone levels from *First hour* to *Ten years*
- Slip-up log that keeps your best streak, your savings and what triggered each relapse
- Day and night themes
- Android home screen widgets: one habit, or a scrolling list of all of them, each with a
  running clean-time clock and a progress bar to the next milestone
- No account, no tracking: all data stays on the phone, with backup / restore to a file

## Install on Android (APK)

1. Open the [latest release](https://github.com/Andoryu07/Bad_HQ/releases/latest) on your phone.
2. Download **Bad-HQ.apk** and open it.
3. If Android asks, allow installing apps from your browser / file manager, then tap **Install**.

Direct link: <https://github.com/Andoryu07/Bad_HQ/releases/latest/download/Bad-HQ.apk>

The app runs entirely offline; everything it needs is inside the APK.

## Install on Windows

1. Download [Bad-HQ-Setup.exe](https://github.com/Andoryu07/Bad_HQ/releases/latest/download/Bad-HQ-Setup.exe) and open it.
2. The app is not signed, so Windows may say it protected your PC. Choose **More info**, then **Run anyway**.

It installs for your user only, adds a Start menu shortcut and works offline. To update, run the
newer installer over it; your data stays. The phone, web and Windows versions each keep their own data. Use
the backup file in *Setup* to move it between them.

## Use it on the web / install from the browser

<https://andoryu07.github.io/Bad_HQ/>

The web version caches itself on the first visit and then works with no connection.
Use the browser menu's **Install app** / **Add to Home screen** to get it as an app icon.

## Development

```bash
npm install
npm run dev        # local dev server
npm run build      # production build into dist/
```

Android (needs Android Studio / the Android SDK and JDK 21):

```bash
npm run android:sync   # build the web app and copy it into android/
npm run android:open   # open the project in Android Studio
```

Windows (after `npm run build`, on a Windows PC):

```bash
cd desktop
npm install
npm run dist           # builds desktop/out/Bad-HQ-Setup.exe
npm test -- "out/win-unpacked/Bad HQ.exe"   # checks that the built app opens and works
```

Every push to `main` builds a new APK and Windows installer with GitHub Actions and publishes them as a release,
and redeploys the web version to GitHub Pages.

### APK signing

Android only installs an update over an existing app when both are signed with the same
key. The build uses a key from these repository secrets
(*Settings → Secrets and variables → Actions*):

| Secret | Value |
| --- | --- |
| `BADHQ_KEYSTORE_BASE64` | the keystore file, base64 encoded |
| `BADHQ_KEYSTORE_PASSWORD` | keystore / key password |
| `BADHQ_KEY_ALIAS` | key alias |

Without them the APK is still built, but signed with a throwaway debug key, so a new
version has to replace the old one by uninstalling first (export a backup before that).

## Tech

Vanilla JavaScript + Vite, a service worker (vite-plugin-pwa) for offline use, and
Capacitor to package the same app as a native Android APK, and Electron for the Windows app. Fonts: Bricolage Grotesque and
JetBrains Mono, bundled locally.
