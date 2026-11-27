// Marks the page as the desktop app (no Capacitor => the game already behaves like the web build:
// no in-app purchases, no AdMob, sponsor slot kept).
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('cocDesktop', { platform: process.platform });
