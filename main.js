const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: "FlintBase",
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  // Replace with your hosted URL or local build file
  const startUrl = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:5173' 
    : 'https://flintbase.netlify.app'; // Change this to your deployed URL

  win.loadURL(startUrl);

  // Remove default menu
  Menu.setApplicationMenu(null);

  // win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
