// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, ipcMain, net, shell, nativeImage, dialog } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once
require("./backup").setup();      // Backup: the save icon next to Settings (kit backup.js)
const clipboard = require("./clip");      // the clipboard the same way on every Electron version (await it)

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const APP = "aGoldenReaction";
const RELEASES = "https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest";
const EXE_NAME = process.platform === "linux" ? "aGoldenReaction.AppImage" : "aGoldenReaction.exe";          // the file to download from a release

let exeAssetUrl = null;
let win = null;

if (!require("./single").claim(app, "aGoldenReaction")) return;      // one copy at a time: a second one offers to show or force-close the open one
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });      // also brings it back from the tray

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 960, minWidth: 380, minHeight: 500, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a",
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  // The app never leaves its own page: a dropped file or a link must not replace it
  win.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(win.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault();
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
  });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  require("./tray").attach(win, { name: "aGoldenReaction", ui: {"row": "sw", "spots": [["#winCard", "append"]]} });   // the "Minimize to the system tray" switch
}

ipcMain.handle("app-version", () => app.getVersion());

/* ---- Claude (Settings > AI): the page's request goes out from here; only ever to Anthropic's API */
ipcMain.handle("http-post", async (_e, url, headers, body) => {
  if (!/^https:\/\/api\.anthropic\.com\//.test(String(url))) return { ok: false, error: "not-allowed" };
  try {
    const r = await fetch(url, { method: "POST", headers: headers || {}, body: String(body || ""), signal: AbortSignal.timeout(180000) });
    return { ok: true, status: r.status, body: await r.text() };
  } catch (e) { return { ok: false, error: "network" }; }
});

/* ---- the page searches GIF and picture sites itself (the app's own page only): those sites don't send the permission
   header a page needs to read their answers, so it is added here. Requests go out as a normal Chrome. */
app.whenReady().then(() => {
  const { session } = require("electron");
  const ses = session.defaultSession, chromeUA = ses.getUserAgent().replace(/\s+(Electron|agoldenreaction|aGoldenReaction)\/\S+/gi, "");
  ses.webRequest.onBeforeSendHeaders({ urls: ["https://*/*"] }, (d, cb) => {
    const h = d.requestHeaders; h["User-Agent"] = chromeUA;
    if (/(^|\.)reddit\.com$/.test(new URL(d.url).hostname)) h["User-Agent"] = "aGoldenReaction/1.0 (reaction picture search)";
    cb({ requestHeaders: h });
  });
  ses.webRequest.onHeadersReceived({ urls: ["https://*/*"] }, (d, cb) => {
    if (d.webContentsId === undefined) return cb({});
    const h = Object.assign({}, d.responseHeaders);
    for (const k of Object.keys(h)) if (/^access-control-allow-(origin|credentials)$/i.test(k)) delete h[k];
    h["Access-Control-Allow-Origin"] = ["*"];
    cb({ responseHeaders: h });
  });
});

/* ---- saving and copying the picture the page made */
ipcMain.handle("save-data", async (_e, dataUrl, name) => {
  try {
    const m = /^data:([\w/+.-]+);base64,(.+)$/s.exec(String(dataUrl || ""));
    if (!m) return { ok: false, error: "Bad picture" };
    const dir = saveDir(); fs.mkdirSync(dir, { recursive: true });
    const target = freeName(dir, name);
    fs.writeFileSync(target, Buffer.from(m[2], "base64"));
    return { ok: true, path: target, name: path.basename(target) };
  } catch (e) { return { ok: false, error: String(e.message || e) }; }
});
ipcMain.handle("copy-image", async (_e, dataUrl) => { try { await clipboard.writeImage(nativeImage.createFromDataURL(String(dataUrl))); return true; } catch { return false; } });
ipcMain.handle("copy-text", (_e, t) => { try { clipboard.writeText(String(t)); return true; } catch { return false; } });

/* ---- saving results: Downloads\<App>\name (never over an existing file) */
// Downloads\<App> unless you chose another folder (Settings → Where files are saved; the files already there can move with it)
const saveDir = require("./savedir").setup(() => path.join(app.getPath("downloads"), APP));
function freeName(dir, name) {
  name = String(name || "file").replace(/[\\/:*?"<>|\x00-\x1f]/g, "_").slice(-180) || "file";
  const m = /^(.*?)((?:\.tar)?\.[^.]+)?$/.exec(name);
  let n = name, i = 2;
  while (fs.existsSync(path.join(dir, n))) n = m[1] + " (" + i++ + ")" + (m[2] || "");
  return path.join(dir, n);
}
/* ---- My folder (Settings → Sources): a folder of your own reaction pictures, chosen in the system's folder picker and
   noted in myfolder.json. The page only ever gets the list of pictures in that folder (three levels deep) and can only
   copy, drag or show files inside it. Nothing in it is changed. */
const MY_FILE = () => path.join(app.getPath("userData"), "myfolder.json");
const myDir = () => { try { const d = JSON.parse(fs.readFileSync(MY_FILE(), "utf8")).dir; return typeof d === "string" && d && fs.statSync(d).isDirectory() ? d : ""; } catch { return ""; } };
const inMine = (p) => { const d = myDir(); if (!d || typeof p !== "string") return false; const r = path.relative(path.resolve(d), path.resolve(p)); return !!r && !r.startsWith("..") && !path.isAbsolute(r); };
const MY_PIC = /\.(gif|jpe?g|png|webp)$/i;
function myList() {
  const d = myDir(), out = []; if (!d) return { dir: "", files: [] };
  const walk = (dir, depth) => { let L = []; try { L = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of L) { if (out.length >= 5000) return; const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (depth < 3 && !e.name.startsWith(".")) walk(p, depth + 1); }
      else if (e.isFile() && MY_PIC.test(e.name)) { try { const st = fs.statSync(p); out.push({ p, name: e.name, size: st.size, at: st.mtimeMs, url: require("url").pathToFileURL(p).href }); } catch {} } } };
  walk(d, 0); return { dir: d, files: out };
}
ipcMain.handle("my-list", () => myList());
ipcMain.handle("my-pick", async () => {
  const r = await dialog.showOpenDialog(win, { title: "Your folder of reaction pictures", properties: ["openDirectory"], defaultPath: myDir() || app.getPath("pictures") });
  if (r.canceled || !r.filePaths[0]) return myList();
  try { fs.writeFileSync(MY_FILE(), JSON.stringify({ dir: r.filePaths[0] })); } catch {}
  return myList();
});
ipcMain.handle("my-clear", () => { try { fs.unlinkSync(MY_FILE()); } catch {} return { dir: "", files: [] }; });
ipcMain.handle("my-show", (_e, p) => { if (inMine(p)) shell.showItemInFolder(p); return true; });
// a file of My folder on the clipboard as a file (the same way as Copy for Discord)
ipcMain.handle("my-copy", async (_e, p) => {
  if (!inMine(p) || !fs.existsSync(p)) return { ok: false, error: "Not in your folder" };
  try {
    if (process.platform === "linux") {
      const uri = "file://" + p.split("/").map(encodeURIComponent).join("/") + "\r\n";
      const tools = process.env.WAYLAND_DISPLAY ? [["wl-copy", ["--type", "text/uri-list"]], ["xclip", ["-selection", "clipboard", "-t", "text/uri-list", "-i"]]] : [["xclip", ["-selection", "clipboard", "-t", "text/uri-list", "-i"]], ["wl-copy", ["--type", "text/uri-list"]]];
      for (const [cmd, args] of tools) { const ok = await new Promise((done) => { try { const c = require("child_process").execFile(cmd, args, { timeout: 8000 }, (err) => done(!err)); c.on("error", () => done(false)); c.stdin.end(uri); } catch { done(false); } }); if (ok) return { ok: true, path: p }; }
      return { ok: false, error: "Install xclip or wl-clipboard to copy files" };
    }
    const put = await require("./aghelper").ask("clipfiles|" + p, 12000);
    return put === "1" ? { ok: true, path: p, size: fs.statSync(p).size } : { ok: false, error: "The clipboard didn't take it" };
  } catch (err) { return { ok: false, error: String((err && err.message) || err).slice(0, 200) }; }
});
/* ---- dragging the open GIF or picture straight into Discord: the page asks for the file first (prep-file, into the
   same temporary folder Copy for Discord uses), then starts the drag with it. Only files in that folder are dragged. */
const tmpDir = () => path.join(os.tmpdir(), "aGoldenReaction");
ipcMain.handle("prep-file", async (_e, url, name) => {
  if (typeof url !== "string" || !/^https:\/\//.test(url)) return { ok: false };
  try { fs.mkdirSync(tmpDir(), { recursive: true }); const file = path.join(tmpDir(), String(name || "reaction.gif").replace(/[\\/:*?"<>|]+/g, "-"));
    const res = await net.fetch(url); if (!res.ok) return { ok: false };
    const buf = Buffer.from(await res.arrayBuffer()); fs.writeFileSync(file, buf); return { ok: true, path: file, size: buf.length }; }
  catch (err) { return { ok: false }; }
});
ipcMain.on("drag-out", (e, file) => {
  try { if (typeof file !== "string" || !(path.dirname(path.resolve(file)) === path.resolve(tmpDir()) || inMine(file)) || !fs.existsSync(file)) return;
    e.sender.startDrag({ file, icon: nativeImage.createFromPath(path.join(__dirname, "icon.png")).resize({ width: 48, height: 48 }) }); } catch (err) {}
});
/* ---- "Copy for Discord": the file itself goes on the clipboard (pasting it in Discord uploads it, still animated) */
ipcMain.handle("copy-file-url", async (_e, url, name) => {
  if (typeof url !== "string" || !/^https:\/\//.test(url)) return { ok: false, error: "Bad link" };
  try {
    const dir = path.join(os.tmpdir(), "aGoldenReaction"); fs.mkdirSync(dir, { recursive: true });
    // the copies from earlier days are tidied away
    for (const f of fs.readdirSync(dir)) { try { const p = path.join(dir, f); if (Date.now() - fs.statSync(p).mtimeMs > 2 * 864e5) fs.unlinkSync(p); } catch {} }
    const file = path.join(dir, String(name || "reaction.gif").replace(/[\\/:*?"<>|]+/g, "-"));
    const res = await net.fetch(url);
    if (!res.ok) return { ok: false, error: "The site answered " + res.status + "." };
    const buf = Buffer.from(await res.arrayBuffer()), size = buf.length; fs.writeFileSync(file, buf);
    if (process.platform === "linux") {
      // Linux: the file goes on the clipboard as a file (text/uri-list) through wl-copy (Wayland) or xclip (X11);
      // without either, its link is copied instead (Discord shows most GIF links as the moving GIF)
      const uri = "file://" + file.split("/").map(encodeURIComponent).join("/") + "\r\n";
      const tools = process.env.WAYLAND_DISPLAY ? [["wl-copy", ["--type", "text/uri-list"]], ["xclip", ["-selection", "clipboard", "-t", "text/uri-list", "-i"]]] : [["xclip", ["-selection", "clipboard", "-t", "text/uri-list", "-i"]], ["wl-copy", ["--type", "text/uri-list"]]];
      for (const [cmd, args] of tools) {
        const ok = await new Promise((done) => { try { const p = require("child_process").execFile(cmd, args, { timeout: 8000 }, (err) => done(!err)); p.on("error", () => done(false)); p.stdin.end(uri); } catch { done(false); } });
        if (ok) return { ok: true, size, path: file };
      }
      await clipboard.writeText(url);
      return { ok: true, size, path: file, linkOnly: true };
    }
    // Windows: the helper program (helper/AgHelper.cs, built with the app; no window, no PowerShell) puts it on the
    // clipboard as a file; if it can't, the link is copied instead
    const put = await require("./aghelper").ask("clipfiles|" + file, 12000);
    if (put !== "1") { await clipboard.writeText(url); return { ok: true, size, path: file, linkOnly: true }; }
    return { ok: true, size, path: file };
  } catch (err) { return { ok: false, error: String((err && err.message) || err).slice(0, 200) }; }
});
ipcMain.handle("save-url", async (e, id, url, name) => {
  if (typeof url !== "string" || !/^https?:\/\//.test(url)) return { ok: false, error: "Bad link" };
  const dir = saveDir(); fs.mkdirSync(dir, { recursive: true });
  const target = freeName(dir, name), part = target + ".part";
  try {
    const res = await net.fetch(url);
    if (!res.ok) { let msg = "The server answered " + res.status + "."; try { msg = (await res.json()).error || msg; } catch {} return { ok: false, error: msg }; }
    const total = Number(res.headers.get("content-length")) || 0;
    const out = fs.createWriteStream(part);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      if (!out.write(Buffer.from(value))) await new Promise((r) => out.once("drain", r));
      done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("save-progress", id, pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    fs.renameSync(part, target);
    return { ok: true, path: target };
  } catch (err) {
    try { fs.unlinkSync(part); } catch {}
    return { ok: false, error: "Couldn't download it (" + (err.message || err) + ")." };
  }
});
ipcMain.handle("open-path", (_e, p) => (typeof p === "string" && p.startsWith(saveDir()) ? shell.openPath(p) : null));
ipcMain.handle("show-path", (_e, p) => { if (typeof p === "string" && p.startsWith(saveDir())) shell.showItemInFolder(p); });
ipcMain.handle("open-folder", () => { fs.mkdirSync(saveDir(), { recursive: true }); return shell.openPath(saveDir()); });

/* ---- updates from the GitHub release */
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }
ipcMain.handle("update-check", async () => {
  const current = app.getVersion(), page = RELEASES;
  // the newest version from where the release page's address points (not counted against GitHub's hourly limit)
  try {
    const res = await fetch(page, { redirect: "manual", headers: { "User-Agent": APP } });
    if (res.status === 429) return { ok: false, error: "rate-limit", reset: Math.floor(Date.now() / 1000) + (Number(res.headers.get("retry-after")) || 3600), current };
    const loc = res.headers.get("location") || "", v = /\/releases\/tag\/v?([^/?#]+)$/.exec(loc);
    if (!v) return { ok: false, error: res.status === 404 || /\/releases\/?$/.test(loc) ? "http-404" : "http-" + res.status, current };
    const latest = v[1];
    exeAssetUrl = page.replace(/\/releases\/latest$/, "/releases/download/v" + latest + "/" + EXE_NAME);          // the plain download link (not counted either)
    return { ok: true, current, latest, available: newer(latest, current) };
  } catch { return { ok: false, error: "network", current }; }
});
ipcMain.handle("update-install", async (e) => {
  const target = require("./self").file();
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    let res = await fetch(exeAssetUrl, { headers: { "User-Agent": APP }, redirect: "manual" });          // the plain download link: no key, not counted
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), APP + "-update.exe");
    const out = fs.createWriteStream(tmp);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    // the whole program or nothing (12-17 sweep): a dropped connection must never copy a cut-off file over the app
    { let sz = -1, mz = ""; try { sz = fs.statSync(tmp).size; const fd = fs.openSync(tmp, "r"), b = Buffer.alloc(2); fs.readSync(fd, b, 0, 2, 0); fs.closeSync(fd); mz = b.toString("latin1"); } catch {}
      if (sz <= 0 || (total && sz !== total) || mz !== (process.platform === "linux" ? "\x7fE" : "MZ")) { try { fs.rmSync(tmp, { force: true }); } catch {} return { ok: false, error: "incomplete" }; } }
    if (/[%^&|<>!"]/.test(target) || /[%^&|<>!"]/.test(os.tmpdir())) return { ok: false, error: "odd-path" };      // these break the update script
    if (process.platform === "linux") {           // a new file next to the AppImage, renamed over it, then started
      const next = target + ".new"; fs.copyFileSync(tmp, next); fs.chmodSync(next, 0o755); fs.renameSync(next, target); try { fs.unlinkSync(tmp); } catch {}
      spawn(target, [], { detached: true, stdio: "ignore" }).unref(); setTimeout(() => app.quit(), 300); return { ok: true };
    }
    const script = path.join(os.tmpdir(), APP + "-update.cmd");
    fs.writeFileSync(script, ["@echo off", "set tries=0", ":wait", "timeout /t 1 /nobreak >nul",
      `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "exit /b 1",
      ":run", `start "" "${target}"`, `del "${tmp}"`, 'del "%~f0"'].join("\r\n"));
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch { return { ok: false, error: "network" }; }
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
