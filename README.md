# aGoldenReaction

Find the right reaction GIF or picture fast, keep your favourites, and paste it in Discord. For Windows and Linux.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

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

## Where your files go

Your GIFs and pictures go in your own Windows account's folder, `C:\Users\<you>\aGolden\aGoldenReaction\Files` (Linux: `~/aGolden/aGoldenReaction/Files`), made when the first one is saved. Only your account can open it, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used (nothing moves by itself). **Settings → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it touches on your PC

### Windows
| | |
|---|---|
| **Reads** | Nothing of yours outside its own settings. |
| **Writes** | `%APPDATA%\aGoldenReaction` (settings, Favorites, your keys if you add them, Claude's kept answers; your searches only if you turn that on) and what you save in `C:\Users\<you>\aGolden\aGoldenReaction\Files` (or the folder you choose). While an update you chose installs: the new `.exe` next to the old one, swapped in place. |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your user's startup list (Task Manager → Startup apps), removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Linux
| | |
|---|---|
| **Reads** | Nothing of yours outside its own settings. |
| **Writes** | `~/.config/aGoldenReaction` (settings, Favorites, your keys if you add them, Claude's kept answers; your searches only if you turn that on) and what you save in `~/aGolden/aGoldenReaction/Files` (or the folder you choose). While an update you chose installs: the new `.AppImage` is downloaded next to the one you run and renamed over it. |
| **Changes to your system** | Only if you turn on *Start when I sign in*: one file in `~/.config/autostart`, removed when you turn it off. |
| **Administrator rights** | Never asked for. |

## What it sends over the internet

**By itself:** nothing. Nothing is loaded from the internet when it opens (the spell checker is off). It only checks for updates when you press *Check for updates*, or each time it opens if you turn on *Check for updates when the app opens*. It never installs by itself: you press Update, unless you turn on *Install right away when I press Check for updates* (then a check you start installs what it finds).

Everything else happens only when you use the feature:

- **A search** (only when you start one): **your words** go to the sources you switched on: `tenor.com` (its search page), `www.bing.com` (Bing Images), `www.reddit.com`, `api.klipy.com` (with your Klipy key), `api.giphy.com` (with your GIPHY key). The GIFs and pictures they answer with are loaded from where they are. Those sites see your IP address, as for any search. Requests to Reddit say they come from aGoldenReaction; the others use a normal browser name.
- **Claude (optional, off):** only if you turn it on and add your key: your words, and small still frames of up to 40 candidates, go to `api.anthropic.com`.
- **Copy for Discord / Save:** downloads that one GIF or picture from where it is.
- **Update checks:** `api.github.com`: this repo's newest release, and its download when you press Update.
- **Open the page:** opens it in your browser, only when you click it.

That's the complete list of addresses in the code. There's no account, no ads, no analytics and no log server. A Claude API key, if you add one, stays on your device and goes only to `api.anthropic.com` (each search costs a little on your own Claude Console account).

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

> ⚠️ **Reset the app** and **Uninstall and delete its settings** can't be undone: they delete your **Favorites**, your keys and your remembered searches (files you saved stay). Plain **Uninstall** keeps them, so you get them back if you install the app again.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app asks once more and shows what will be deleted; nothing happens unless you say Yes. **Reset the app** deletes its settings and opens it again; **Uninstall** removes the app's own file (or, in an unzipped copy, only the files on its own list that are still exactly as built: same name, size and SHA-256), its Start menu shortcuts and starting with Windows; **Uninstall and delete its settings** does both. Folders go only if nothing else is left in them. One plain, visible command window does what only works once the app has closed. Files you saved with it always stay.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenReaction.exe`, then `%APPDATA%\aGoldenReaction` and, if you want, what you saved in `C:\Users\<you>\aGolden\aGoldenReaction\Files`. If you turned on *Start with Windows*, turn it off first.

**Linux:** Close it (also from the tray) and delete `aGoldenReaction.AppImage`, then `~/.config/aGoldenReaction` and, if you want, what you saved in `~/aGolden/aGoldenReaction/Files`. If you turned on *Start when I sign in*, turn it off first (or delete its file in `~/.config/autostart`).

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
