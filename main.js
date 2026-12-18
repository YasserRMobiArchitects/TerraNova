// Terra Nova pour Windows : une fenêtre qui ouvre le jeu (game/index.html), sans Internet.
const { app, BrowserWindow, shell, Menu } = require("electron");
const path = require("path");

// Une seule fenêtre du jeu à la fois : relancer l'exe remet la fenêtre existante devant.
if (!app.requestSingleInstanceLock()) app.quit();

let win;

function create() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1600,
    height: 900,
    backgroundColor: "#0c1a1f",
    title: "Terra Nova",
    icon: path.join(__dirname, "build", "icon.png"),
    show: false,
    webPreferences: { contextIsolation: true, sandbox: true, backgroundThrottling: false },
  });
  win.once("ready-to-show", () => { win.maximize(); win.show(); });

  const wc = win.webContents;
  // Les liens externes s'ouvrent dans le navigateur, le jeu reste dans la fenêtre.
  wc.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: "deny" }; });
  wc.on("will-navigate", (e, url) => { if (!url.startsWith("file:")) { e.preventDefault(); shell.openExternal(url); } });
  // F11 plein écran, F5 recharger, Ctrl+Maj+I outils de développement.
  wc.on("before-input-event", (e, input) => {
    if (input.type !== "keyDown") return;
    if (input.key === "F11") { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    else if (input.key === "F5") { wc.reload(); e.preventDefault(); }
    else if (input.control && input.shift && input.key.toLowerCase() === "i") wc.toggleDevTools();
  });

  win.loadFile(path.join(__dirname, "game", "index.html"));
}

app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(create);
app.on("window-all-closed", () => app.quit());
