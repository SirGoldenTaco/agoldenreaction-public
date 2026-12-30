<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

Finde schnell das passende Reaktions-GIF oder Bild, behalte deine Favoriten und füge es in Discord ein. Für Windows und Linux.

Kostenlos und Open Source. Die Downloads werden von GitHub aus dem Code in diesem Repository erstellt, und du kannst das selbst überprüfen (siehe [Selbst überprüfen](#checking-it-yourself)).

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Alle außer English wurden mit einem lokalen KI-Modell übersetzt und anschließend
geprüft: Einige Zeilen können auf English bleiben oder etwas steif klingen. Korrekturen sind willkommen (Issue eröffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese vorhanden ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einem Suchfeld, wobei jede Sprache in ihrem eigenen Namen geschrieben ist. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Finden"></a><br><b>Finden</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Einstellungen (alle aus)"></a><br><b>Einstellungen (alle aus)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Benutzeroberfläche der App, erstellt aus diesem Code (das kleine *Web*-Label neben dem Namen ist der Vorschau-Modus, in dem sie aufgenommen wurden). Es gibt bewusst keinen Screenshot der Suchergebnisse: Diese würden Bilder anderer Personen zeigen.</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Start setup** durch die Einstellungen: ein Pfad aus Schritten, zwischen denen man springen kann, wobei die Einstellungen jedes Schritts als große Karten dargestellt werden, mit den vorgenommenen Änderungen und **Undo** daneben, während Zurück und Weiter immer sichtbar bleiben. Es ändert sich nichts, solange man nichts ändert; **Start setup überspringen** lässt alles so, wie es ist, und Einstellungen → Start setup → **Start setup erneut ausführen** zeigt es erneut an. **Einstellungen aus einer anderen aGolden-App übernehmen** (anfangs deaktiviert, nur angezeigt, wenn eine andere aGolden-App auf diesem Computer ihr Aussehen gespeichert hat) kopiert das Thema, die Sprache, die aGoldenHub-Leiste und die Fensterumschalter dieser App; nichts verlässt den Computer. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) lässt das X und Beenden zuerst fragen.

Um zu suchen, mindestens eine Quelle aktivieren (**Einstellungen → Quellen**) und **Internet** (**Einstellungen → AI/Internet**): beide sind anfangs deaktiviert.

## Was sie macht

- **Suche mit deinen eigenen Worten** („überraschtes Pikachu“, „ich, wenn der Build endlich durchläuft“), für GIFs, Bilder oder beides.
- **Quellen, die du wählst:** **Tenor**, **das Web** (Bing Bilder), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) und **Klipy** oder **GIPHY** mit deinem eigenen kostenlosen Schlüssel. **Keine ist anfangs aktiv**: Wähle sie in *Einstellungen → Quellen*.
- **Mein Ordner (optional, aus):** Ein Ordner mit deinen eigenen Reaktionsbildern und GIFs (Einstellungen → Quellen, drei Ebenen tief). Die, deren Dateiname deinen Worten entspricht, werden unter *Aus meinem Ordner* angezeigt. In ihm wird nichts geändert oder irgendwohin gesendet.
- **Sichere Suche:** Anstößige Inhalte bleiben ausgeblendet, es sei denn, du aktivierst *Anstößige Inhalte anzeigen* (aus).
- **Internet (Einstellungen → KI/Internet, anfangs aus):** Während es aus ist, geht nichts in der App online, außer Update-Prüfungen (die haben ihre eigenen Schalter), daher braucht eine Suche, dass es an ist. Wenn du es zuerst ausschaltest, siehst du, was stoppt.
- **✦ KI-Suche (optional, KI startet auf Aus):** In **Einstellungen → KI/Internet → Wer antwortet ✨** wählst du **Claude** (dein eigener Schlüssel), **OpenRouter** (dein eigener Schlüssel), **Anderer Dienst** (eine OpenAI-kompatible Adresse und einen Schlüssel, die du eingibst) oder **Auf diesem PC (Ollama)** (nichts verlässt deinen Computer), und schaltest dann **✦ KI-Suche** ein. Die KI übersetzt deine Beschreibung in die richtigen Suchanfragen und Meme-Namen, prüft dann die Kandidaten und stellt die echten Treffer nach vorne, mit ein paar Worten dazu, warum. Bei einem kostenpflichtigen Dienst zahlst du diesen Dienst pro Suche. Mehrere können angehakt sein: Dann fragt jede Suche, welcher antwortet. Ihre Antworten werden eine Woche auf diesem Gerät gespeichert, sodass dieselbe Suche erneut nichts kostet (*Gespeicherte KI-Antworten vergessen* löscht sie). Während KI auf Aus steht, wird kein ✦-Button angezeigt und nichts wird je an eine KI gesendet.
- **Ein öffnen** zeigt es neben den Ergebnissen mit seinen Buttons: ← → geht zum vorherigen oder nächsten, Enter kopiert es für Discord, und du kannst das Bild direkt in Discord ziehen. **Ähnliches** sucht anhand seines Namens. **Schnelle Stimmungen** (Einstellungen → Suchen, aus) fügt Ein-Tasten-Suchen unter das Suchfeld ein (Ja, Nein, Lachen, Geschockt…).
- **Dann:** **Für Discord kopieren** legt die Datei selbst in die Zwischenablage (Ctrl+V in Discord lädt sie hoch, weiterhin animiert; auf Linux braucht dies `wl-clipboard` oder `xclip`, andernfalls wird ihr Link kopiert und die App sagt das). **Speichern** du es, behalte es in **Favoriten** (✕ entfernt eines) oder **Link kopieren**.
- **Discords Upload-Limit** (Einstellungen → Discord: 10, 50 oder 500 MB, anfangs 10): Ein geöffnetes GIF sagt, ob es passt, **Passt für Discord** lässt die bekannten zu schweren aus, und **Für Discord verkleinern** (aus) kopiert die leichtere Version, die die Seite anbietet (Tenor, Klipy und GIPHY haben eine), oder den Link, wenn es keine gibt. Die App kodiert GIFs nicht neu.
- **Favoriten als Regale:** Eines pro Sammlung, die du erstellst, mit Tags und einer Suche über Namen, Tags und Sammlungen. **Favoriten zählen, die ich benutze** (Einstellungen → Favoriten, aus) fügt die Regale Meist benutzt und Kürzlich benutzt hinzu; es zählt nur auf diesem Gerät (*Zählungen vergessen* löscht sie).
- **Suchen merken (optional, aus):** Deine letzten Suchen unter dem Suchfeld, nur auf diesem Gerät (✕ vergisst eine, Alle vergessen vergisst sie alle). Aus: Nach einer Suche wird nichts gespeichert. Wenn du es ausschaltest, wird gefragt, ob die gespeicherten vergessen werden sollen.
- **GIFs in den Ergebnissen abspielen (optional, aus):** Aus, sind Ergebnisse weiterhin Bilder, bis du auf eines zeigst (weniger Daten). Ein GIF oder Bild, das nicht geladen werden kann, sagt *Konnte nicht laden*.
- **Updates:** *Beim Start nach Updates suchen* (der Button oben) öffnet einen Bildschirm mit jedem Schritt; was gerade passiert, bleibt oben. *Beim Start nach Updates suchen*, *Sofort installieren, wenn ich auf Nach Updates suchen drücke* und *Update-Bildschirm von selbst schließen* (Einstellungen → Updates) sind optional (aus). Ein Update-Download, der abgebrochen wird, kein Programm ist oder auf einer vollen Festplatte nicht passt, wird abgelehnt und sagt warum.
- **Sicherung (optional, aus):** Das Speichern-Symbol neben Einstellungen. Eine Kopie der App-Einstellungen (deine Schlüssel nur in einer kopierten, mit Passwort gesperrten Version) geht an die Orte, die du wählst: **ein Ordner** (OneDrive-, Google Drive- oder Dropbox-Ordner funktionieren auch), **ein USB-Stick** (kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (nur während Internet an ist), bei jeder Änderung, einmal täglich oder nur wenn du drückst. **Mit Passwort sperren** verschlüsselt die Kopie (AES-256-GCM, Schlüssel aus deinem Passwort mit scrypt); **Vergleichen** zeigt, was eine Kopie ändern würde, und **Zurückholen** stellt sie wieder her. Kopien werden in `C:\Users\<du>\aGolden\aGoldenReaction\Backups` (Linux `~/aGolden/aGoldenReaction/Backups`) und den Orten, die du gewählt hast, gespeichert.
- **Protokolle:** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Einstellungen\logs\errors.txt`, höchstens 512 KB, eine ältere Datei behalten; Zurücksetzen leert sie). Nichts wird gesendet. **Meine Protokolle exportieren** (Einstellungen → Protokolle) speichert eine Kopie, aus der zuerst persönliche Details entfernt wurden (dein Benutzername, der Name dieses Computers, dein Home-Ordner, E-Mail- und Internetadressen, Schlüssel) und zeigt sie an, bevor du sie speicherst.
- **Dein Look:** Der gleiche Look wie die anderen aGolden-Apps: Die Tabs als eine Reihe verbundener Buttons in der oberen Reihe, Einstellungen rechts. In einem breiten Fenster ist Einstellungen ein Board: Jede Gruppe eine Karte in 2 oder 3 Spalten, eine Suche oben (sie findet auch ähnliche Treffer), Updates und die Gefahrenzone unten quer. **Wo die App ist** zeigt die .exe (AppImage) mit **Anzeigen** und **Verschieben…** (Start mit Windows und die Shortcuts folgen ihr). Light, Dark und AMOLED-Theme, Textgröße, Bewegung (anfangs aus), Tray-Optionen und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alle aus. Auf Linux braucht das Tray-Symbol AppIndicator-Unterstützung (auf GNOME eine Erweiterung).
- **Großer Text und schmale Fenster:** Die Textgröße ist der echte Zoom des Fensters; die obere Reihe bleibt eine Reihe (die eigenen Dinge der App werden zuerst verkürzt, dann werden Nach Updates suchen und Einstellungen zu Icons), und Pop-ups, Nachrichten und Einstellungen bleiben innerhalb des Fensters.
- **Touchscreens:** Wische nach links oder rechts, um Tabs zu wechseln.

**Alles startet ausgeschaltet.** Jede Quelle und jeder Schalter in Einstellungen ist beim ersten Öffnen aus, **Internet** startet aus und **Wer antwortet ✨** startet auf **Aus**, und die App geht nicht online, bis du Internet einschaltest und eine Suche startest, oder auf *Nach Updates suchen* drückst. Das Thema folgt der Hell-/Dunkel-Einstellung deines Geräts, bis du eines auswählst.

## Herunterladen und starten

### Windows 10 / 11 (64-bit)
1. Lade **`aGoldenReaction.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) herunter.
2. Führe es aus. Es muss nichts installiert werden.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows die Meldung anzeigen: *„Windows hat deinen PC geschützt“*: Klicke auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei wirklich aus diesem Code erstellt wurde, siehe [Selbst prüfen](#checking-it-yourself).

### Linux (64-Bit)
> **Die Linux-Datei ist vorerst entfernt.** Die Datei der Version 1.11 wurde am 22. Dezember 2026 entfernt, weil einer von etwa 70 Virenscannern sie gemeldet hat. Es sieht nach einem Fehlalarm aus, aber sie bleibt entfernt, bis die Ursache gefunden und behoben ist. Die Schritte unten funktionieren wieder, sobald sie zurück ist. [Details](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11).

1. Lade **`aGoldenReaction.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) herunter.
2. Mache es ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführen erlauben*, oder `chmod +x aGoldenReaction.AppImage`.
3. Öffne es. Es muss nichts installiert werden, keine Administratorrechte erforderlich. Falls es sich nicht öffnet, starte es aus einem Terminal, um den Grund zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

Noch keine Android-Version verfügbar. Oder installiere es von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), sobald es dort aufgeführt ist.

Die .exe-Datei und das AppImage können aus jedem beliebigen Ordner ausgeführt werden, in den du sie legst, und du kannst sie jederzeit verschieben: Was die App speichert, befindet sich in
ihrem eigenen Ordner (siehe [Wo die App Dinge speichert](#where-it-keeps-things)), niemals daneben.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner deines eigenen Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (deren Einstellungen, Favoriten, die gespeicherten Antworten der KI, deine Schlüssel, falls du welche hinzufügst, verschlüsselt, und `logs` mit deren eigenen Fehlern; deine Suchanfragen nur, wenn du das aktivierst), `Files` (was du speicherst, sofern du keinen anderen Ordner wählst), `Backups` (nur, wenn du Backup aktivierst) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start gegen dessen
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur dein Konto kann es öffnen, daher hat jedes Konto
  auf einem geteilten PC sein eigenes.
- **Linux:** dasselbe, in `~/aGolden/aGoldenReaction`.
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und du kannst sie jederzeit verschieben: nichts hängt davon ab, wo sie sich befindet. Sie
  verschiebt sich nie von selbst.
- **Kommen aus einer früheren Version:** deren Einstellungen werden einmalig von `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`) hierher verschoben;
  der alte Ordner wird nur entfernt, nachdem die Kopie geprüft wurde. Ein Dateien-Ordner, den eine frühere Version verwendet hat und der noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben). Ein Claude-Schlüssel aus einer früheren Version wird nicht übernommen: füge ihn erneut in Einstellungen → AI/Internet hinzu.
- **Schlüssel und Passwörter (deine KI-Schlüssel, deine Klipy- und GIPHY-Schlüssel sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutz deines Kontos (DPAPI), auf Linux im
  System-Keyring (ohne Keyring: nur, während die App läuft, sodass du es beim nächsten Mal erneut eingibst).
  Ein Schlüssel, den eine frühere Version im Klartext gespeichert hatte, wird beim ersten Lesen verschlüsselt.
- **KI startet auf Aus und Internet startet aus.** Bis du in Einstellungen → AI/Internet eine KI wählst, wird nirgendwo in der App ein ✦-Button angezeigt und nichts wird jemals an eine KI gesendet.

**Einstellungen → Ändern…** wählt einen anderen Ordner; **Standard verwenden** kehrt zurück. Wenn du es änderst, fragt die App, ob das bereits Gespeicherte verschoben werden soll: nichts wird aus einem Ordner verschoben, den du gewählt hast (nur aus dem eigenen Dateien-Ordner); alles andere in diesem Ordner bleibt, und wenn es nichts Eigenes gibt, wird nicht gefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt den Ordner, in dem alles gespeichert wird, und **Wo die App ist** → **Anzeigen** zeigt die .exe (AppImage) selbst. **Verschieben…** legt die .exe (AppImage) in einen Ordner, den du wählst, nach einer Abfrage: Mit Windows starten und deine Shortcuts dazu folgen ihr, die App startet von dort neu und die alte Kopie wird gelöscht. Nichts anderes wird verschoben.

## Was sie auf deinem PC anfasst

### Windows
| | |
|---|---|
| **Reads** | Eigene Einstellungen. **My folder**, nur wenn du eines auswählst: die Namen und Größen der Bilder und GIFs darin (drei Ebenen tief) sowie diejenigen, deren Namen deinen Suchbegriffen entsprechen, um sie anzuzeigen. In diesem Ordner wird nichts geändert. Das **start setup** sucht nach dem gespeicherten Aussehen (`Settings\look.json`: Theme, Sprache, aGoldenHub-Leiste, Fensterumschalter) anderer aGolden-Apps in `C:\Users\<you>\aGolden`, um **Bring settings from another aGolden app** anzubieten; nichts anderes von ihnen wird gelesen. |
| **Notes from aGoldenHub** | Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien im eigenen `Einstellungen`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App hinterlassen wird, oder von einer zweiten Kopie dieser App, wenn du dort **Force close** wählst (die offene Kopie beendet sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn du die App dort anklickst, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbliebene Notiz beim Start. Nichts wird online gesendet. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (Einstellungen, Favoriten, deine Schlüssel, falls du welche hinzufügst, die gespeicherten Antworten der KI, ihr Fehlerprotokoll in `logs` und `look.json` mit ihrem Theme, ihrer Sprache, ihrer aGoldenHub-Leiste und ihren Fensterumschaltern für das Start-Setup einer anderen aGolden-App; deine Suchanfragen nur, wenn du das aktivierst) und das, was du in `C:\Users\<you>\aGolden\aGoldenReaction\Files` (oder dem Ordner deiner Wahl) speicherst. Backup, nur wenn du es aktivierst: seine Kopien in `Backups` und an den von dir gewählten Orten. Für **Für Discord kopieren** und das Herausziehen einer Datei: eine Kopie dieser einen Datei in deinem temporären Ordner (`%TEMP%\aGoldenReaction`), die nach zwei Tagen entfernt wird. Während eine von dir gewählte Aktualisierung installiert wird: die neue `.exe` neben der alten, die an Ort und Stelle ausgetauscht wird. |
| **Changes to Windows** | Nur wenn du *Start with Windows* aktivierst: ein Eintrag in der Autostartliste deines Benutzers (Taskleiste → Startprogramme), der entfernt wird, wenn du es deaktivierst. Nur wenn du **Move…** (Ort der App) drückst: deine Verknüpfungen zur .exe (Desktop, Startmenü, Taskleiste) werden auf den neuen Ort umgeleitet. |
| **Administrator rights** | Nie angefordert. |

### Linux
| | |
|---|---|
| **Reads** | Seine eigenen Einstellungen. **My folder**, nur wenn du eines auswählst (wie unter Windows). Das **start setup** sucht nach dem gespeicherten Look (`Settings/look.json`) anderer aGolden-Apps in `~/aGolden`, um **Bring settings from another aGolden app** anzubieten; nichts anderes von ihnen wird gelesen. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (Einstellungen, Favoriten, deine Schlüssel, falls du welche hinzufügst, die gespeicherten Antworten der KI, ihr Fehlerprotokoll in `logs` und `look.json`; deine Suchen nur, wenn du das aktivierst) und das, was du in `~/aGolden/aGoldenReaction/Files` speicherst (oder den Ordner, den du wählst). Backup, nur wenn du es aktivierst: seine Kopien in `Backups` und an den Orten, die du ausgewählt hast. Für **Für Discord kopieren** und das Herausziehen eines Elements: eine Kopie dieser einen Datei im temporären Ordner (`/tmp/aGoldenReaction` auf den meisten Systemen), nach zwei Tagen entfernt. Während eine von dir gewählte Aktualisierung installiert wird: Das neue `.AppImage` wird neben dem heruntergeladenen, das du ausführst, heruntergeladen und darüber umbenannt. |
| **Changes to your system** | Nur, wenn du *Start when I sign in* aktivierst: eine Datei in `~/.config/autostart`, entfernt, wenn du es deaktivierst (**Move…** zeigt auf den neuen Ort). |
| **Administrator rights** | Nie angefordert. |

## Was es über das Internet sendet

**Von selbst:** nichts. Beim Öffnen wird nichts aus dem Internet geladen (der Rechtschreibprüfer ist aus). Es prüft nur nach Updates, wenn du auf *Nach Updates suchen* klickst, oder jedes Mal beim Öffnen, wenn du *Beim Start nach Updates suchen* aktivierst. Es installiert nie von selbst: Du drückst Aktualisieren, außer du aktivierst *Sofort installieren, wenn ich auf Nach Updates suche drücke* (dann installiert eine von dir gestartete Prüfung das, was sie findet).

**Internet** (Einstellungen → KI/Internet) startet aus: Solange es aus ist, geht nichts davon online (nur Update-Prüfungen, die eigene Schalter haben, und eine KI **Auf diesem PC (Ollama)**, die deinen Computer nie verlässt). Alles andere passiert nur, wenn Internet an ist und du die Funktion nutzt:

- **Eine Suche** (nur wenn du eine startest): **deine Wörter** gehen an die Quellen, die du eingeschaltet hast: `tenor.com` (deren Suchseite), `www.bing.com` (Bing Bilder), `www.reddit.com`, `api.klipy.com` (mit deinem Klipy-Schlüssel), `api.giphy.com` (mit deinem GIPHY-Schlüssel). Die GIFs und Bilder, mit denen sie antworten, werden von dort geladen, wo sie liegen. Diese Seiten sehen deine IP-Adresse, wie bei jeder Suche. Anfragen an Reddit geben an, dass sie von aGoldenReaction kommen; die anderen verwenden einen normalen Browsernamen.
- **✦ KI-Suche** (nur wenn du in Einstellungen → KI/Internet eine KI wählst, die standardmäßig auf Aus steht, und ✦ KI-Suche aktivierst): Deine Wörter und kleine Standbilder von bis zu 40 Kandidaten gehen an die gewählte KI, mit deinem Schlüssel. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Anderer Dienst:** die Adresse, die du eingegeben hast; **Auf diesem PC (Ollama):** `127.0.0.1:11434`, die deinen Computer nie verlässt. Bei mehreren angekreuzten fragt jede Suche, welche antwortet.
- **Für Discord kopieren / Speichern / eines herausziehen:** lädt dieses eine GIF oder Bild von dort herunter, wo es liegt (ein geöffnetes wird einen Moment nach dem Öffnen abgerufen, damit es gezogen werden kann). Bei aktiviertem **Für Discord verkleinern** ist eine Datei über dem Limit die leichtere Kopie von derselben Seite.
- **WebDAV / Nextcloud**, nur wenn du Backup mit einem WebDAV-Ort aktiviert und Internet an ist: Die Backup-Kopie, an die Adresse, die du eingegeben hast, mit dem Benutzernamen und Passwort, die du angegeben hast.
- **Update-Prüfungen:** `github.com`: wo die „neueste Veröffentlichung“-Adresse dieses Repositories hinweist (das ist die neueste Version) und der direkte Downloadlink der Datei, wenn du auf Aktualisieren drückst. GitHub zählt weder das eine noch das andere gegen sein stündliches Limit; falls es jemals „zu viele“ sagt, teilt dir die App die Zeit mit, zu der du es erneut versuchen kannst.
- **Seite öffnen:** öffnet sie in deinem Browser, nur wenn du darauf klickst.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps, mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (zunächst deaktiviert) fügt eine Leiste hinzu, die durch diese führt. Beide sind
  einfache Links: Es wird nichts geladen oder gesendet, bis Sie auf einen klicken.

Das ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analysen und keinen Protokollierungsserver: Das Fehlerprotokoll bleibt auf Ihrem Computer. Ein KI-Schlüssel, falls Sie einen hinzufügen, bleibt auf Ihrem Gerät und wird nur an den zugehörigen Dienst gesendet (bei einem kostenpflichtigen Dienst kostet jede Suche einen kleinen Betrag auf Ihrem eigenen Konto dort).

## Pop-ups und Befehlsfenster

Jede Frage und jede Meldung ist ein eigenes Pop-up der App mit eigenem Design. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up innerhalb der App sagt dies vorher, zusammen mit dessen Funktion: während eine Aktualisierung installiert wird (**Update to v…**, **Force update** oder **Install right away when I press Check for updates**: Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, ersetzt die alte .exe durch die neue Version, öffnet die App erneut und schließt sich selbst) und für **Reset the app** / **Uninstall** im Bereich Danger zone (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Beenden** (wird angeboten, wenn eine zweite Kopie geöffnet wird, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Beenden verweigert, informiert ein Popup darüber und fragt zuerst ab. Erst nach **Ja** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Abfrage) und diese Kopie zu beenden; es wird nichts anderes ausgeführt. **Nein** lässt alles unverändert.

Das Deaktivieren von **Internet** oder das Setzen von KI auf **Off** zeigt zunächst ein Popup mit allem an, was in dieser App gestoppt wird. **Verschieben…** (Ort der App) fragt zuerst ab und zeigt an, von wo nach wo verschoben wird.

Die **Beenden …?**-Frage (wird angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein **Nicht mehr fragen**-Kästchen: Wenn dieses angekreuzt und **Beenden** gedrückt wird, wird **Vor dem Beenden fragen** deaktiviert, und Einstellungen aktiviert es wieder. Kein anderes Pop-up hat ein solches Kästchen; die Gefahrenzone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf den eigenen Maschinen von GitHub (Windows und Linux); nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt den exakten Build.
- **Signierte Attestierungen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 und VirusTotal:** Jede Version listet den SHA-256-Hash jeder Datei auf und verlinkt deren VirusTotal-Scan (ca. 70 Antivirus-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Logs oder Berichte gesendet werden.
- **Selbst bauen:** Fork das Repo und führe den Workflow *Build apps* aus, oder auf deinem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** sind nicht rückgängig zu machen: Sie löschen deine Favoriten, deine Schlüssel und deine gespeicherten Suchanfragen, einschließlich der Einstellungen und des Fehlerprotokolls. **Von dir gespeicherte Dateien bleiben erhalten**, es sei denn, du aktivierst das Kästchen unten. Auch die Kopien im Backup (`Backups` und die von dir gewählten Speicherorte) bleiben erhalten: Lösche sie selbst, falls du sie entfernen möchtest.

**Über die App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis du sie öffnest). Drücke eine Schaltfläche 3 Mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, bevor du Ja sagst.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen und das Starten mit Windows (Linux: bei der Anmeldung), und zeigt dir dann an, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im App-Ordner befindet; andernfalls löschst du sie selbst). **Von dir gespeicherte Dateien bleiben erhalten**, es sei denn, du aktivierst **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein von dir selbst gewählter Ordner bleibt immer erhalten. Der App-Ordner wird nur gelöscht, wenn nichts mehr darin enthalten ist.

**Manuell:**

**Windows:** Schließen (auch aus dem Systembereich) und `aGoldenReaction.exe` löschen, wo auch immer du sie abgelegt hast, dann `C:\Users\<you>\aGolden\aGoldenReaction` (der `Files`-Ordner enthält deine gespeicherten Dateien: behalte ihn, falls du ihn brauchst). Falls du *Mit Windows starten* aktiviert hast, deaktiviere es zuerst.

**Linux:** Schließen (auch aus dem Systembereich) und `aGoldenReaction.AppImage` löschen, dann `~/aGolden/aGoldenReaction`. Falls du *Beim Anmelden starten* aktiviert hast, deaktiviere es zuerst (oder lösche seine Datei in `~/.config/autostart`). Ein in deinem System-Schlüsselbund gespeicherter Schlüssel bleibt dort, bis du ihn mit der Schlüsselbund-App deines Desktops entfernst.

## Hinweise

- Windows 10 / 11 (64-Bit) und Linux (64-Bit). Noch keine Android-Version.
- Die Quellen unterliegen ihren eigenen Nutzungsbedingungen; die App öffnet deren normale Suchseiten (oder deren API mit Ihrem eigenen Schlüssel), genau wie Sie es selbst tun würden. Eine Website, die ihre Seiten ändert, kann diese Quelle bis zu einem App-Update lahmlegen.
- Schlüssel, die Sie hinzufügen (Ihre KI-Schlüssel, Klipy, GIPHY), verbleiben auf Ihrem Gerät und werden nur an den jeweiligen Dienst gesendet.
- Ein Hobbyprojekt, das ohne Gewähr bereitgestellt wird.
- Einen Fehler gefunden? [Ein Issue eröffnen](../../issues/new/choose) (persönliche Daten bitte weglassen). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet außerdem die seit der vorherigen Version geänderten Dateien auf, mit einem Link zum zeilenweisen Vergleich.

## Lizenz

[MIT](LICENSE).

## Über

Finde Reaktions-GIFs und Bilder schnell, speichere Favoriten und füge sie in Discord ein. Windows und Linux. Kein Konto, keine Verfolgung.
