# What changed in aGoldenReaction

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.12.0

- **New window (Windows and Linux).** The app draws its own window now: the name, the menu and the window buttons hang from the frame, in place of the plain title bar. Moving it, resizing it and dragging it to an edge of the screen work as before. The one difference on Windows 11: resting the mouse on the maximize button no longer shows its layout choices; **Win + Z** still does.
- **New: Motion** (**Settings → Display → Motion**): Full, Calm or Off. Buttons light up as the mouse comes near, pages slide the way you go, and pop-ups open from the button you pressed. It starts **Off**, and stays off while your system's own animations are off.
- **New: Settings → Suggest or report a bug.** Two buttons open this app's page on GitHub in your browser, with the app's version and your system filled in. You write and send it yourself; the app sends nothing.
- **A new version opens as the new version (Windows),** also when an older one is still open. Before, it started the old one again; now the app asks to close the older one first, and says which version is open.
- **Fixed (Windows): the taskbar icon no longer goes blank after an update.** Windows took the icon from a Start menu entry that pointed at the old version's temporary folder. The entry now follows the .exe you keep, and starts the app again when you click it.
- **Windows' firewall keeps its answer after an update** (from this version on): every version unpacks to the same folder, so it's asked at most once more.
- **Backup:** one button per copy; Bring back shows first what would change. With WebDAV / Nextcloud, your computers list each other's copies, and only the number of copies you chose is kept there.
- **Easier to read:** in the Light theme every button can be read, and the main button of a pop-up is gold in every theme.
- **Settings say things once:** doubled rows, buttons and lines are gone.
- **Languages:** the messages when a file can't be copied are translated in all 14 other languages.
- **Clean-up:** code nothing used any more is gone.

No new internet connections, and every new setting starts off.

## 1.11

- **New look, the same as the other aGolden apps:** the tabs as one row of joined buttons in the top row, Settings on the right. On a wide window Settings is a board: every group a card in 2 or 3 columns, one search on top that also finds near matches, Updates and the Danger zone across the bottom. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…** (Start with Windows and the shortcuts follow it).
- **New: Find uses the whole window.** An opened GIF or picture sits beside the results with its buttons: ← → go to the one before or after, Enter copies it for Discord, and you can drag the picture straight into Discord. **More like this** searches from its name. **Quick moods** (Settings → Search, off at first) adds one-press searches under the search box (Yes, No, Laugh, Shocked…).
- **New: Favorites as shelves:** one per collection you make, with tags and a search across names, tags and collections. **Count the favorites I use** (Settings → Favorites, off at first) adds the Most used and Recently used shelves; it counts on this computer only.
- **New: Discord's upload limit** (Settings → Discord: 10, 50 or 500 MB, 10 at first). An open GIF says whether it fits, **Fits Discord** leaves out the ones known to be too heavy, and **Shrink for Discord** (off at first) copies the lighter copy the site offers (Tenor, Klipy and GIPHY have one), or the link when there is none. The app does not re-encode GIFs.
- **New: My folder** (Settings → Sources, off at first): a folder of your own reaction pictures and GIFs (three levels deep). The ones whose file name matches your words show under "From my folder". Nothing in it is changed or sent anywhere.
- **New: Settings → AI/Internet** (replaces the Claude card and the Show AI features switch). **Internet** starts off: while it's off nothing in the app goes online except update checks (their own switches), so **a search now needs Internet on** as well as a source. After this update, turn Internet on once in Settings → AI/Internet to search again. **Who answers ✨** starts at **Off**; besides Claude (your own key) you can now pick **OpenRouter** (your own key), **Other service** (an OpenAI-compatible address and key you type) or **On this PC (Ollama)** (nothing leaves your computer). Several can be ticked: then each ✦ AI search asks which one answers. A Claude key added in an earlier version has to be added again there.
- **New: Backup (off at first):** the save icon next to Settings. Copies of the app's settings go to a folder, a USB key or WebDAV / Nextcloud (only while Internet is on), each change, once a day or only when you press; **Lock with a password** encrypts the copy, **Compare** shows what a copy would change and **Bring back** restores it.
- **New: Settings → Logs.** The app keeps a short list of its own errors on this computer only; nothing is sent. **Export my logs** saves a copy with personal details taken out and shows it to you first.
- **Start setup:** a path of steps you can jump along, each step's settings as large cards with what you changed and Undo; fewer, fuller pages, and Back and Next always in view. **Bring settings from another aGolden app** (off at first) can copy the theme, language, aGoldenHub bar and Window switches of another aGolden app on this computer; nothing leaves the computer.
- **Check for updates** opens a screen with each step; what's happening now stays at the top. **Close the update screen by itself** (Settings → Updates) starts off. An update download that is cut off, isn't a program, or doesn't fit on a full disk is refused and says why.
- **Big text and narrow windows:** text size is the window's real zoom now; the top row stays one row (the app's own things shorten first, then Check for updates and Settings become icons), 150%/200% text counts as a narrower window when the layout is picked, pop-ups and messages stay inside the window, and the Settings chips no longer cover the page. The top row's line and the update message no longer run past the window's edge.
- **Touch screens:** swipe left or right to change tabs.
- **Fixed:** on Linux the top row said Windows. Each GIF gets its own file name, so dragging one never drops another one with the same name. On Linux, the Force update help no longer talks about Windows' command window.
- **Languages:** many messages, tooltips and settings that still showed in English are now translated in all 14 other languages (with a local AI model, then checked).

New internet connections only when you turn them on: the AI you pick (OpenRouter, or the address you type; On this PC (Ollama) stays on your computer; AI starts at Off) and WebDAV backups. Internet starts off, and every new setting starts off.

## 1.10

- **Languages:** the app now shows itself in 15 languages. It opens in your device's language when it has it, in English otherwise; Settings → Language changes it. Translated with a local AI model and checked; nothing is translated online.
- **Force close asks first:** if you open a second copy and choose Force close while the open copy runs as administrator, a pop-up now says Windows PowerShell would be started once, without a window, to ask Windows for administrator rights, and does it only after **Yes**. Since version 1.9 this step ran without that pop-up (Windows' own administrator prompt still asked first), and the page didn't mention it; the page now does.
- **Top row:** a thin line now sits after the platform name (Windows, Linux…), so the platform isn't taken for a tab. It stays halfway between the name and the first tab, also with bigger text.
- **Fixed: Settings could flicker.** Settings kept redrawing itself: the app rewrote its name and version in the top-left corner after every change on the page, and the rolling aGoldenHub line woke the Settings sections every few seconds. Both now happen only when something really changes, so Settings stays still.

No new internet connections, and every setting stays off.

## 1.9

- **New layout: nothing folds any more.** Every group of Settings and every card with a title is always open: no fold arrows, no Expand all / Collapse all. Two things stay folded on purpose: the Danger zone and the language list. Cards sit in columns, as many as fit (one on a narrow window, up to four on a wide one, never more columns than cards), and Settings uses the same columns, with its search box. Text and search boxes now have the app's own look instead of the system's.
- **New: Settings → Show AI features (off at first).** Until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off and nothing is sent to an AI; the start setup shows only this switch.
- **The app can be asked to close itself.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) updates, uninstalls or closes this app while it is open, it leaves a small note file (`quit.txt`) in this app's own `Settings` folder; the app sees it within half a second, deletes it and quits the normal way. **Force close**, when you open a second copy, uses the same note first, so it also works when the open copy runs as administrator. Nothing is read from the note and nothing goes online.
- **Update checks no longer count against GitHub's hourly limit.** The newest version is read from where this repo's plain "newest release" address on `github.com` points, and the download uses the file's plain link (before: `api.github.com`). If GitHub ever answers "too many", the app tells you the time to try again.
- **Removed:** unused code: the error-log calls, and code that handled the names of the developer's own copies of the apps. None of it did anything in this public copy.

No new internet connections (the update check now asks `github.com` instead of `api.github.com`), and every setting stays off.

## 1.8

- **Settings: search, Expand all, Collapse all.** Under the Settings title, a search box keeps only the groups of settings that hold the words you type (what you type stays in the app: nothing is saved or sent), and two buttons open or fold every group at once. While you search, a matching group is shown open even if it was folded.
- **Fixed: the aGoldenHub bar sat over the start setup.** With the bar turned on, it covered the setup's own buttons at the bottom. The bar now stays hidden until the start setup is closed.
- **Fixed: on a wide window, a start-setup step could squeeze into a narrow column,** with a second "Settings" title above it. In the start setup there is one column now, and no extra title or search row.
- **Fixed: on a wide window, Settings could leave a column almost empty.** A group of cards that the page keeps together counted as one block, so it all went to one column. Each card is placed by itself now.
- **(Windows) The open app can be asked to come to the front.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) is used and you click this app there while it is already open, and Windows won't let the Hub bring the window up itself (the app sits in the tray, for example), the Hub leaves a small note file, `raise.txt`, in this app's own settings folder; the app sees it within half a second, deletes it, and brings its window up. No second copy is started for it. Nothing is read from the note and nothing goes online.

No new internet connections, and every setting stays off.

## 1.7

- **The app uses the window's whole width** and adapts when you resize it, on every tab. Settings shows its cards in two or three columns on a wide window and in one on a narrow one.
- **Pop-ups are easier to read:** a line under the app's name, a bigger title and bigger buttons; files and folders are shown in their own boxes; a short text no longer gets a scroll bar.
- **Fixed: an empty tick box in pop-ups** that have no tick box.
- **The Quit question has a tick box: Don't ask again.** Ticking it and pressing Quit turns **Ask before quitting** off; Settings turns it back on. No other pop-up has it.
- **Fixed: Settings could show a group meant for another device** (a phone-only group on the PC).

No new internet connections, and every setting stays off.

## 1.6

- **Changed: everything the app keeps is in one folder,** `C:\Users\<you>\aGolden\aGoldenReaction` (Linux `~/aGolden/aGoldenReaction`): `Settings`, `Files` and, if it needs one, its helper program in `bin` (checked against its SHA-256 before every start). Your settings are moved there once from `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`); the old folder is removed only after the copy is checked.
- **Changed:** the .exe and the AppImage run from any folder, and you can move them any time; the app never moves itself.
- **Changed: your Claude, Klipy and GIPHY keys are kept encrypted** (Windows: DPAPI; Linux: the system keyring, or only while the app runs if there's none). One kept in plain text by an earlier version is encrypted the first time it's read.
- **Changed: Danger zone.** **Uninstall** now also removes the app's settings, and **keeps your saved files** unless you tick **Also delete my saved files (N files, X MB)** (unticked). **Reset the app** empties only its settings. A folder you picked yourself always stays.
- **Changed:** every pop-up is the app's own, in its look. A command window (while an update installs, or for Reset / Uninstall) is announced first by a pop-up saying what it does.
- **New: Settings → aGoldenHub:** a card showing one of the other public aGolden apps, with a link to [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), and **Show the aGoldenHub bar at the bottom of the app** (off). Plain links: nothing is loaded or sent.
- **Changed: Settings** is one panel with a card per group; each group's title folds it (remembered on this device).
- **Fixed:** opening the app right after closing it no longer says it's already open: it waits a few seconds and opens.

No new internet connections, and every setting stays off (the new aGoldenHub bar too).

## 1.5

- **Fixed:** the Claude features stopped working with the newest Claude models (an error saying "tool_choice: type tool and any are not supported for this model"). They work again; nothing more about you is sent.
- **Changed:** when there's only one file to move, the question says "Move it" / "Leave it where it is".

## 1.4

- **⚠ Fixed: changing the files folder could move files that weren't the app's.** In 1.3, after you had picked a folder of your own in Settings, changing the folder again offered to move **every** file in that folder, not only this app's. If you pressed **Move them**, those files were moved (never deleted) into the folder you switched to: look there to put them back. Now nothing moves from a folder you picked (everything only from the app's own Files folder); anything else in a folder you picked stays, and if there's nothing of its own, nothing is asked.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed: where your saved GIFs and pictures go** (Windows and Linux): your own `C:\Users\<you>\aGolden\aGoldenReaction\Files` (Linux `~/aGolden/aGoldenReaction/Files`), made when the first one is saved, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used: nothing moves by itself.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.
- **Fixed:** the *Saved to…* message showed only the last part of the folder; it shows the whole folder.

Settings unchanged (all off). No new internet connections.

## 1.3

- **Fixed:** when opened from another app (for example [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), the app could take that app's file for its own: its Danger zone showed the wrong file, and Uninstall or a self-update could have acted on it. It now always checks and uses its own file.

## 1.2

- **New: More results** at the end of a search loads the next page.
- **Fixed:** the Favorites search box is readable in the Light theme.
- **New: Start setup.** The first time you open the app, and once after this update, a short setup goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is. Settings → Start setup → **Run the start setup again** shows it again.
- **New, off: Ask before quitting.** The X (when it doesn't close to the tray) and **Quit** ask first.
- **New: Settings → Danger zone** (folded until you open it): **Reset the app**, **Uninstall** and **Uninstall and delete its settings**. Each button must be pressed 3 times, then the app asks once more and shows what will be deleted. Uninstall removes the app's own file, its own folder in `%LOCALAPPDATA%\Programs` if it was installed there (in an unzipped copy: only the files on the app's own list, written when it was built, that are still exactly as they were: same name, size and SHA-256), its Start menu shortcuts and starting with Windows. Folders go only if nothing else is left in them. What only works once the app has closed is done by one plain, visible command window; no script file, nothing hidden. Files you saved with the app always stay.
- **Your files go to `Documents\aGoldenReaction`** (Linux: `~/Documents/aGoldenReaction`) unless you pick another folder. A folder used before stays in use while it has files in it.
- **No PowerShell anymore.** Copy for Discord uses a small helper program built from its source in the same GitHub build.
- **Fixed:** the top bar is readable in the Light theme.

No new internet connections.

## 1.1 — first public release

- **First public release:** find reaction GIFs and pictures (Tenor, the web, Reddit, Klipy, GIPHY: each off until you switch it on), keep Favorites, Save, and Copy for Discord (the file itself, still animated).
- **Everything starts off:** every source and every setting, and the app doesn't go online until you start a search or press *Check for updates*. Adult results stay out unless you turn them on.
- **Optional ✨ Claude search** with your own Claude API key (off; you pay Anthropic, per search).
- **Remember my searches** is off until you turn it on, and stays on your device.
- **Windows and Linux** (64-bit). No Android version yet.
