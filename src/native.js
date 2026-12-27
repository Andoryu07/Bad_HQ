// Bits that only run inside the Android app.
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { go, currentPath } from './router.js';

export const isNative = Capacitor.isNativePlatform();

// Dark status-bar icons on the paper theme, light icons on the night theme.
export function syncSystemBars(dark) {
  if (!isNative) return;
  SystemBars.setStyle({ style: dark ? SystemBarsStyle.Dark : SystemBarsStyle.Light }).catch(() => {});
}

// Hardware back button: close an open sheet first, then walk back through
// screens, and only leave the app from the home screen.
export async function setupBackButton(closeSheet) {
  if (!isNative) return;
  const { App } = await import('@capacitor/app');
  App.addListener('backButton', ({ canGoBack }) => {
    if (closeSheet()) return;
    if (canGoBack && history.state && history.state.idx > 0) history.back();
    else if (currentPath() !== '/') go('/', { replace: true });
    else App.minimizeApp();
  });
}

// Tapping a widget opens the app with a badhq://habit/<id> link.
export async function setupHabitLinks(beforeOpen) {
  if (!isNative) return;
  const { App } = await import('@capacitor/app');
  const open = (url) => {
    const m = /^badhq:\/\/habit\/([\w-]+)$/.exec(url || '');
    if (!m) return;
    beforeOpen();
    go(`/habit/${m[1]}`);
  };
  App.addListener('appUrlOpen', ({ url }) => open(url));
  const launch = await App.getLaunchUrl();
  if (launch) open(launch.url);
}

// Android WebView cannot "download" a file, so the backup is written to the
// app's cache and handed to the share sheet (save to Files, Drive, email...).
export async function shareBackupFile(name, text) {
  const [{ Filesystem, Directory, Encoding }, { Share }] = await Promise.all([
    import('@capacitor/filesystem'),
    import('@capacitor/share'),
  ]);
  const { uri } = await Filesystem.writeFile({
    path: name,
    data: text,
    directory: Directory.Cache,
    encoding: Encoding.UTF8,
  });
  await Share.share({ title: 'Bad HQ backup', files: [uri], dialogTitle: 'Save your Bad HQ backup' });
}
