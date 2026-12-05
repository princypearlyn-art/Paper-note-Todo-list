const { app, BrowserWindow } = require('electron');

function createWindow() {
    const win = new BrowserWindow({
        width: 460,
        height: 640,
        resizable: false,
        autoHideMenuBar: true,
        webPreferences: { contextIsolation: true }
    });

    win.loadFile('index.html');

    // Uncomment the next line to keep the note behind other windows, like a desktop widget
    // win.setAlwaysOnBottom(true);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => app.quit());