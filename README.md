# aGoldenReaction

Find the right reaction GIF or picture fast, keep your favourites, and paste it in Discord. For Windows and Linux.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. All but English were translated with a local AI model and then
checked: a few lines may stay in English or read a little stiffly. Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded.

## Special thanks

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* label next to its name is the preview mode they were taken in). There's no screenshot of search results on purpose: they'd show other people's pictures.</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## What it does

- **Search in your own words** ("surprised pikachu", "me when the build finally passes"), for GIFs, pictures or both.
- **Sources you choose:** **Tenor**, **the web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs), and **Klipy** or **GIPHY** with your own free key. **None is on at first**: pick them in *Settings → Sources*.
- **Safe search:** adult results stay out unless you turn on *Show adult results* (off).
- **Claude (optional, off):** with your own Claude API key, Claude turns what you describe into the right searches and meme names, then looks at the candidates and puts the real matches first. You pay Anthropic for it, per search. Its answers are kept a week on this device, so the same search again costs nothing (*Forget Claude's kept answers* clears them).
- **AI stays out of sight until you want it.** Settings → **Show AI features** starts off: until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off, and nothing is ever sent to an AI.
- **Then:** **Copy for Discord** puts the file itself on the clipboard (Ctrl+V in Discord uploads it, still animated; on Linux this needs `wl-clipboard` or `xclip`, otherwise its link is copied and the app says so). **Save** it, keep it in **Favorites** (✕ removes one), or **Copy link**.
- **Remember my searches (optional, off):** your last searches under the search box, on this device only (✕ forgets one, Clear all forgets them all). Off: nothing is kept after a search. Turning it off asks whether to forget the ones kept.
- **Play GIFs in the results (optional, off):** off, results are still pictures until you point at one (less data). A GIF or picture that can't be loaded says *Couldn't load*.
- **Updates:** *Check for updates* (the button at the top). *Check for updates when the app opens* and *Install right away when I press Check for updates* (Settings → Updates) are optional (off).
- **Your look:** Light, Dark and AMOLED themes, text size, tray options and *Start with Windows* (Linux: *Start when I sign in*), all off. On Linux the tray icon needs AppIndicator support (on GNOME, an extension).

**Everything starts off.** Every source and every switch in Settings is off the first time you open it, and the app doesn't go online until you start a search or press *Check for updates*. The theme follows your device's light / dark setting until you pick one.

## Download and run

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenReaction.exe`** from the [latest release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Run it. Nothing to install.
3. The file isn't code-signed (that costs money every year), so Windows may say *"Windows protected your PC"*: click **More info → Run anyway**. To be sure the file is really built from this code, see [Checking it yourself](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenReaction.AppImage`** from the [latest release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Make it runnable: right-click → Properties → *Allow executing file as program*, or `chmod +x aGoldenReaction.AppImage`.
3. Open it. Nothing to install, no administrator rights. If it doesn't open, start it from a terminal to see why; some systems need FUSE 2 for AppImages (Ubuntu 24.04 or newer: `sudo apt install libfuse2t64`).

No Android version yet. Or install it from [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) once it lists it.

The .exe and the AppImage run from any folder you put them in, and you can move them any time: what the app keeps is in
its own folder (see [Where it keeps things](#where-it-keeps-things)), never next to it.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (its settings, Favorites, Claude's kept answers, your keys if you add them; your searches only if you turn that on), `Files` (what you save, unless you pick another folder) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenReaction`.
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself).
- **Keys (your Claude, Klipy and GIPHY keys) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time).
  One an earlier version kept in plain text is encrypted the first time it's read.

**Settings → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it touches on your PC

### Windows
| | |
|---|---|
| **Reads** | Nothing of yours outside its own settings. |
| **Notes from aGoldenHub** | While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (settings, Favorites, your keys if you add them, Claude's kept answers; your searches only if you turn that on) and what you save in `C:\Users\<you>\aGolden\aGoldenReaction\Files` (or the folder you choose). While an update you chose installs: the new `.exe` next to the old one, swapped in place. |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your user's startup list (Task Manager → Startup apps), removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Linux
| | |
|---|---|
| **Reads** | Nothing of yours outside its own settings. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (settings, Favorites, your keys if you add them, Claude's kept answers; your searches only if you turn that on) and what you save in `~/aGolden/aGoldenReaction/Files` (or the folder you choose). While an update you chose installs: the new `.AppImage` is downloaded next to the one you run and renamed over it. |
| **Changes to your system** | Only if you turn on *Start when I sign in*: one file in `~/.config/autostart`, removed when you turn it off. |
| **Administrator rights** | Never asked for. |

## What it sends over the internet

**By itself:** nothing. Nothing is loaded from the internet when it opens (the spell checker is off). It only checks for updates when you press *Check for updates*, or each time it opens if you turn on *Check for updates when the app opens*. It never installs by itself: you press Update, unless you turn on *Install right away when I press Check for updates* (then a check you start installs what it finds).

Everything else happens only when you use the feature:

- **A search** (only when you start one): **your words** go to the sources you switched on: `tenor.com` (its search page), `www.bing.com` (Bing Images), `www.reddit.com`, `api.klipy.com` (with your Klipy key), `api.giphy.com` (with your GIPHY key). The GIFs and pictures they answer with are loaded from where they are. Those sites see your IP address, as for any search. Requests to Reddit say they come from aGoldenReaction; the others use a normal browser name.
- **Claude (optional, off):** only if you turn it on and add your key: your words, and small still frames of up to 40 candidates, go to `api.anthropic.com`.
- **Copy for Discord / Save:** downloads that one GIF or picture from where it is.
- **Update checks:** `github.com`: where this repo's "newest release" address points (that is the newest version), and the file's plain download link when you press Update. GitHub doesn't count either one against its hourly limit; if it ever says "too many", the app tells you the time to try again.
- **Open the page:** opens it in your browser, only when you click it.

- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

That's the complete list of addresses in the code. There's no account, no ads, no analytics and no log server. A Claude API key, if you add one, stays on your device and goes only to `api.anthropic.com` (each search costs a little on your own Claude Console account).

## Pop-ups and command windows

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an
in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or
**Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the
new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall**
in the Danger zone (it finishes the job once the app has closed).

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Settings turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

## Checking it yourself

- **The code:** everything the app runs is in this repo (`desktop/` and `web/`).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines (Windows and Linux); nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to.
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC (Node.js 22):
  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete your Favorites, your keys and your remembered searches, with its settings. **Files you saved stay** unless you tick the box below.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **Files you saved stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenReaction.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenReaction`
(its `Files` folder holds what you saved: keep it if you want it). If you turned on *Start with Windows*, turn it off first.

**Linux:** Close it (also from the tray) and delete `aGoldenReaction.AppImage`, then `~/aGolden/aGoldenReaction`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app.

## Notes

- Windows 10 / 11 (64-bit) and Linux (64-bit). No Android version yet.
- The sources have their own terms of use; the app opens their normal search pages (or their API with your own key), the same way you would. A site that changes its pages can stop that source until the app is updated.
- Keys you add (Claude, Klipy, GIPHY) stay on your device and go only to their own service.
- A hobby project, provided as is, without warranty.
- Found a bug? [Open an issue](../../issues/new/choose) (keep personal details out of it). A security problem? See [SECURITY.md](.github/SECURITY.md).

## What changed

See [CHANGELOG.md](CHANGELOG.md). Each release also lists the files changed since the one before, with a link to the line-by-line comparison.

## Licence

[MIT](LICENSE).

## About

Find reaction GIFs and pictures fast, keep favourites, and paste them in Discord. Windows and Linux. No account, no tracking.
