'use strict';
const { app, BrowserWindow, Menu, shell, session } = require('electron');
const path = require('path');

// AppImage/.deb on distros that restrict unprivileged user namespaces (e.g. Ubuntu 24.04) can't start Chromium's sandbox;
// the app only loads its own bundled files and sends external links to the system browser, so run without it on Linux.
if (process.platform === 'linux') app.commandLine.appendSwitch('no-sandbox');

const GAME = path.join(__dirname, 'game', 'index.html');
let win = null;

if (!app.requestSingleInstanceLock()) { app.quit(); }
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
}

function isExternal(url) { return /^(https?:|mailto:|tel:)/i.test(url); }

function createWindow() {
  win = new BrowserWindow({
    width: 500, height: 900, minWidth: 360, minHeight: 560,
    title: 'Cóc Nhảy - Frog Jump',
    backgroundColor: '#4fc3d9',
    icon: path.join(__dirname, 'build', 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: process.platform !== 'linux',
      autoplayPolicy: 'no-user-gesture-required'
    }
  });
  if (process.platform !== 'darwin') win.removeMenu();
  // some window managers report innerWidth/innerHeight = 0 while the first script runs; make the game re-measure
  const poke = () => { if (win && !win.isDestroyed()) win.webContents.executeJavaScript("window.dispatchEvent(new Event('resize'))").catch(() => {}); };
  win.webContents.on('did-finish-load', () => { poke(); setTimeout(poke, 400); setTimeout(poke, 1500); });
  win.on('show', poke);
  win.webContents.once('did-finish-load', () => { if (process.env.COC_SHOT) setTimeout(shot, 3500); });
  if (process.env.COC_SHOT) { win.webContents.on('console-message', (e, lvl, msg, line, src) => require('fs').appendFileSync(process.env.COC_SHOT + '-console.txt', lvl + ' ' + msg + ' @' + src + ':' + line + '\n')); }
  win.loadFile(GAME);
  // links (mailto / tel / zalo.me / https) open in the user's own apps/browser, never inside the game window
  win.webContents.setWindowOpenHandler(({ url }) => { if (isExternal(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => {
    if (url.startsWith('file://')) return;
    e.preventDefault();
    if (isExternal(url)) shell.openExternal(url);
  });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type !== 'keyDown') return;
    if (input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    else if (input.key === 'Escape' && win.isFullScreen()) { win.setFullScreen(false); }
  });
  win.on('closed', () => { win = null; });
}

// headless QA helper: COC_SHOT=/path/prefix  -> saves menu screenshot, then quits
async function shot() {
  const fs = require('fs');
  const prefix = process.env.COC_SHOT;
  const save = async (name) => fs.writeFileSync(prefix + name + '.png', (await win.webContents.capturePage()).toPNG());
  try {
    const info = await win.webContents.executeJavaScript(`JSON.stringify({ua:navigator.userAgent, desktop:!!window.cocDesktop, capacitor:!!window.Capacitor, adsNative:window.cocAds&&window.cocAds.isNative(), shopNative:window.cocShop&&window.cocShop.isNative(), ls:(()=>{try{localStorage.setItem('t','1');return localStorage.getItem('t')==='1'}catch(e){return false}})(), title:document.title, w:innerWidth, h:innerHeight, sponsor:!!document.getElementById('sponsorSlotStart')})`);
    fs.writeFileSync(prefix + '-info.json', info);
    await save('-1-start');
    if (process.env.COC_SCRIPT) {
      for (const step of process.env.COC_SCRIPT.split('|')) {
        const [name, js, wait] = step.split('::');
        let r;
        if (js.startsWith('click=')) {
          const rc = await win.webContents.executeJavaScript(`(()=>{const b=document.querySelector(${JSON.stringify(js.slice(6))}).getBoundingClientRect();return [Math.round(b.x+b.width/2),Math.round(b.y+b.height/2)]})()`);
          const wc = win.webContents;
          wc.sendInputEvent({ type: 'mouseMove', x: rc[0], y: rc[1] });
          wc.sendInputEvent({ type: 'mouseDown', x: rc[0], y: rc[1], button: 'left', clickCount: 1 });
          await new Promise(r2 => setTimeout(r2, 80));
          wc.sendInputEvent({ type: 'mouseUp', x: rc[0], y: rc[1], button: 'left', clickCount: 1 });
        } else r = await win.webContents.executeJavaScript(js);
        if (r !== undefined) fs.appendFileSync(prefix + '-log.txt', name + ': ' + JSON.stringify(r) + '\n');
        await new Promise(r => setTimeout(r, +wait || 800));
        await save('-' + name);
      }
    }
  } catch (err) { require('fs').writeFileSync(prefix + '-error.txt', String(err)); }
  await new Promise(r => setTimeout(r, +process.env.COC_HOLD || 0));
  app.quit();
}

app.whenReady().then(() => {
  if (process.platform === 'darwin') Menu.setApplicationMenu(Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { role: 'windowMenu' }]));
  else Menu.setApplicationMenu(null);
  // game is fully local; only PeerJS multiplayer needs the network. Keep default session otherwise.
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { app.quit(); });
