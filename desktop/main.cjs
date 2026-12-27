// Windows version of Bad HQ: shows the same web app in its own window.
// Everything is served from inside the app, so it works with no connection.
const { app, BrowserWindow, Menu, nativeTheme, net, protocol, shell } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.join(__dirname, 'app');
const home = 'app://badhq/index.html';

// A proper origin (instead of file://) keeps saved data in one fixed place.
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

function serve(request) {
  const { host, pathname } = new URL(request.url);
  const file = path.join(root, decodeURIComponent(pathname));
  if (host !== 'badhq' || !file.startsWith(root + path.sep)) return new Response(null, { status: 404 });
  return net.fetch(pathToFileURL(file).href);
}

let win = null;

function openWindow() {
  win = new BrowserWindow({
    width: 460,
    height: 860,
    minWidth: 340,
    minHeight: 480,
    title: 'Bad HQ',
    icon: path.join(__dirname, 'icon.png'),
    backgroundColor: nativeTheme.shouldUseDarkColors ? '#13120f' : '#f3eee3',
  });
  win.on('closed', () => (win = null));

  // Only the app itself opens in this window; web links go to the browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e) => {
    if (!e.url.startsWith('app://badhq/')) e.preventDefault();
  });

  // "Save backup file" asks where to put it.
  win.webContents.session.on('will-download', (_e, item) => {
    item.setSaveDialogOptions({
      title: 'Save your Bad HQ backup',
      defaultPath: item.getFilename(),
      filters: [{ name: 'Bad HQ backup', extensions: ['json'] }],
    });
  });

  win.loadURL(home);
}

// Two copies at once would fight over the same saved data.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.setAppUserModelId('io.github.andoryu07.badhq');
  Menu.setApplicationMenu(null);
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(() => {
    protocol.handle('app', serve);
    openWindow();
  });
}
