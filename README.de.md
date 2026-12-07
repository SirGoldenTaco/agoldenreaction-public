<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenReaction

Finde das richtige Reaktions-GIF oder -Bild schnell, speichere deine Favoriten und füge es in Discord ein. Für Windows und Linux.

Kostenlos und Open Source. Die Downloads werden aus dem Code in diesem Repository von GitHub erstellt, und du kannst das selbst überprüfen (siehe [Prüfen](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls vorhanden, andernfalls auf Englisch. **Einstellungen → Sprache** ändert diese jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`web/lang/`): Nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="(L1)"> <img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"> <img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Einstellungen (alles deaktiviert)"></a><br><b>Einstellungen (alles deaktiviert)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Benutzeroberfläche der App, die mit diesem Code erstellt wurde (die kleine *Web*-Beschriftung neben dem Namen kennzeichnet den Vorschaumodus, in dem sie aufgenommen wurden). Es gibt absichtlich keinen Screenshot von Suchergebnissen: diese würden Bilder anderer Personen zeigen.</sub>

## Erster Start

Wenn Sie die App zum ersten Mal öffnen (und einmal nach einem Update), führt eine kurze **Ersteinrichtung** Sie durch jede Einstellung, jeweils auf einem Bildschirm. Nichts ändert sich, es sei denn, Sie ändern es; **Ersteinrichtung überspringen** lässt alles wie es ist, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Was es kann

- **Suche mit deinen eigenen Worten** ("überraschter Pikachu", "ich, wenn der Build endlich durchläuft") nach GIFs, Bildern oder beidem.
- **Quellen deiner Wahl:** **Tenor**, **das Web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) und **Klipy** oder **GIPHY** mit deinem eigenen kostenlosen Schlüssel. **Keine sind standardmäßig aktiviert**: wähle sie in *Einstellungen → Quellen* aus.
- **Sichere Suche:** Inhalte für Erwachsene bleiben ausgeschlossen, es sei denn, du aktivierst *Explizite Inhalte anzeigen* (deaktiviert).
- **Claude (optional, deaktiviert):** mit deinem eigenen Claude API-Schlüssel wandelt Claude deine Beschreibung in die richtigen Suchanfragen und Meme-Namen um, betrachtet dann die Kandidaten und stellt die echten Übereinstimmungen an den Anfang. Du zahlst Anthropic dafür, pro Suche. Seine Antworten werden eine Woche auf diesem Gerät gespeichert, sodass die gleiche Suche erneut nichts kostet (*Zwischengespeicherte Claude-Antworten vergessen* löscht sie).
- **KI bleibt unsichtbar, bis du sie möchtest.** Einstellungen → **KI-Funktionen anzeigen** ist standardmäßig deaktiviert: bis du es aktivierst, wird nirgendwo in der App etwas über KI angezeigt, jede KI-Einstellung ist deaktiviert und nichts wird jemals an eine KI gesendet.
- **Dann:** **Für Discord kopieren** legt die Datei selbst in die Zwischenablage (Ctrl+V in Discord lädt sie hoch, noch animiert; unter Linux benötigt dies `wl-clipboard` oder `xclip`, andernfalls wird der Link kopiert und die App teilt dies mit). **Speichern**, in **Favoriten** behalten (✕ entfernt einen) oder **Link kopieren**.
- **Meine Suchanfragen merken (optional, deaktiviert):** deine letzten Suchanfragen unter dem Suchfeld, nur auf diesem Gerät (✕ vergisst eine, Alle löschen vergisst alle). Deaktiviert: nichts wird nach einer Suche gespeichert. Das Deaktivieren fragt, ob die gespeicherten Suchanfragen vergessen werden sollen.
- **GIFs in den Ergebnissen abspielen (optional, deaktiviert):** deaktiviert bleiben die Ergebnisse statische Bilder, bis du mit der Maus darüber fährst (weniger Daten). Ein GIF oder Bild, das nicht geladen werden kann, zeigt *Konnte nicht geladen werden*.
- **Updates:** *Nach Updates suchen* (der Button oben). *Beim Öffnen der App nach Updates suchen* und *Updates sofort installieren, wenn ich auf Nach Updates suchen drücke* (Einstellungen → Updates) sind optional (deaktiviert).
- **Dein Aussehen:** Helle, dunkle und AMOLED-Themes, Textgröße, Tray-Optionen und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alles deaktiviert. Unter Linux benötigt das Tray-Symbol AppIndicator-Unterstützung (auf GNOME eine Erweiterung).

**Alles ist standardmäßig deaktiviert.** Jede Quelle und jeder Schalter in den Einstellungen ist beim ersten Öffnen deaktiviert, und die App geht erst dann online, wenn du eine Suche startest oder auf *Nach Updates suchen* drückst. Das Theme folgt der Licht-/Dunkel-Einstellung deines Geräts, bis du eines auswählst.

## Herunterladen und ausführen

### Windows 10 / 11 (64-bit)
1. Laden Sie **`aGoldenReaction.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) herunter.
2. Führen Sie es aus. Es muss nichts installiert werden.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows *"Windows hat Ihren PC geschützt"* anzeigen: klicken Sie auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei wirklich aus diesem Code erstellt wurde, sehen Sie [Überprüfen Sie es selbst](#checking-it-yourself).

### Linux (64-bit)
1. Laden Sie **`aGoldenReaction.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) herunter.
2. Machen Sie es ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführbar erlauben*, oder `chmod +x aGoldenReaction.AppImage`.
3. Öffnen Sie es. Es muss nichts installiert werden, keine Administratorrechte erforderlich. Wenn es sich nicht öffnet, starten Sie es von einem Terminal aus, um die Ursache zu ermitteln; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

Es gibt noch keine Android-Version. Oder installieren Sie es von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), sobald es dort gelistet ist.

Die .exe- und die AppImage-Datei können von jedem Ordner aus ausgeführt werden, in den Sie sie legen, und Sie können sie jederzeit verschieben: Die App speichert ihre Daten in
einem eigenen Ordner (siehe [Wo es Dinge speichert](#where-it-keeps-things)), niemals neben der Datei selbst.

## Wo es Dinge speichert

- **Windows:** alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (seine Einstellungen, Favoriten, gespeicherte Antworten von Claude, Ihre Schlüssel, falls Sie diese hinzufügen; Ihre Suchanfragen nur, wenn Sie dies aktivieren), `Files` (was Sie speichern, es sei denn, Sie wählen einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC sein eigenes hat.
- **Linux:** das Gleiche, in `~/aGolden/aGoldenReaction`.
- **Die .exe (oder AppImage) kann sich in jedem Ordner befinden** und Sie können sie jederzeit verschieben: nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version kommend:** seine Einstellungen werden einmal von `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`) hierher verschoben;
  der alte Ordner wird erst nach der Prüfung der Kopie entfernt. Ein Ordner für Dateien, der von einer früheren Version verwendet wurde und noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).
- **Schlüssel (Ihre Claude-, Klipy- und GIPHY-Schlüssel) werden verschlüsselt gespeichert:** unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen).
  Ein Schlüssel, der in einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Ändern…** wählt einen anderen Ordner aus; **Standard verwenden** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob die bereits gespeicherten Daten verschoben werden sollen: nichts wird aus einem Ordner verschoben, den Sie ausgewählt haben (nur aus ihrem eigenen Ordner "Files"); alles andere in diesem Ordner bleibt erhalten, und wenn sich nichts von ihr darin befindet, wird nichts abgefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was es auf Ihrem PC berührt

### Windows
| | |
|---|---|
| **Reads** | Nichts von Ihren Daten außerhalb seiner eigenen Einstellungen. |
| **Notes from aGoldenHub** | Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App hinterlegt wird, oder von einer zweiten Kopie dieser App, wenn Sie dort **Force close** wählen (die geöffnete Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlegt wird, wenn Sie die App dort anklicken, während sie bereits geöffnet ist (sie wird dann in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts wird online übertragen. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (Einstellungen, Favoriten, Ihre Schlüssel, falls Sie diese hinzufügen, gespeicherte Antworten von Claude; Ihre Suchanfragen nur, wenn Sie dies aktivieren) und was Sie in `C:\Users\<you>\aGolden\aGoldenReaction\Files` (oder dem von Ihnen gewählten Ordner) speichern. Während einer von Ihnen gewählten Aktualisierung: die neue `.exe` neben der alten, die an deren Stelle getauscht wird. |
| **Changes to Windows** | Nur, wenn Sie *Start with Windows* aktivieren: ein Eintrag in der Startliste Ihres Benutzers (Task-Manager → Autostart-Apps), der entfernt wird, wenn Sie dies deaktivieren. |
| **Administrator rights** | Werden niemals angefordert. |

### Linux
| | |
|---|---|
| **Liest** | Nichts von Ihren Daten außerhalb seiner eigenen Einstellungen. |
| **Schreibt** | `~/aGolden/aGoldenReaction/Settings` (Einstellungen, Favoriten, Ihre Schlüssel, falls Sie diese hinzufügen, gespeicherte Antworten von Claude; Ihre Suchanfragen nur, wenn Sie dies aktivieren) und was Sie in `~/aGolden/aGoldenReaction/Files` (oder dem von Ihnen gewählten Ordner) speichern. Während eines Updates, das Sie auswählen: Die neue `.AppImage` wird neben der aktuell ausgeführten heruntergeladen und überschreibt diese. |
| **Änderungen an Ihrem System** | Nur, wenn Sie *Beim Anmelden starten* aktivieren: Eine Datei in `~/.config/autostart`, die beim Deaktivieren entfernt wird. |
| **Administratorrechte** | Werden niemals angefordert. |

## Was es über das Internet sendet

**Von selbst:** nichts. Es wird nichts aus dem Internet geladen, wenn es geöffnet wird (die Rechtschreibprüfung ist deaktiviert). Es sucht nur nach Updates, wenn Sie *Nach Updates suchen* drücken oder jedes Mal, wenn Sie die App öffnen, wenn Sie *Beim Öffnen der App nach Updates suchen* aktivieren. Es installiert sich niemals von selbst: Sie drücken auf Aktualisieren, es sei denn, Sie aktivieren *Sofort installieren, wenn ich nach Updates suche* (dann installiert eine von Ihnen gestartete Überprüfung, was sie findet).

Alles andere geschieht nur, wenn Sie die Funktion verwenden:

- **Eine Suche** (nur beim Start einer): **Ihre Wörter** werden an die von Ihnen aktivierten Quellen gesendet: `tenor.com` (seine Suchseite), `www.bing.com` (Bing Bilder), `www.reddit.com`, `api.klipy.com` (mit Ihrem Klipy-Schlüssel), `api.giphy.com` (mit Ihrem GIPHY-Schlüssel). Die GIFs und Bilder, die sie als Antwort liefern, werden von dort geladen, wo sie sich befinden. Diese Websites sehen Ihre IP-Adresse, wie bei jeder Suche. Anfragen an Reddit geben an, dass sie von aGoldenReaction stammen; die anderen verwenden einen normalen Browsernamen.
- **Claude (optional, deaktiviert):** nur, wenn Sie es aktivieren und Ihren Schlüssel hinzufügen: Ihre Wörter und kleine Standbilder von bis zu 40 Kandidaten werden an `api.anthropic.com` gesendet.
- **Für Discord kopieren / Speichern:** lädt dieses eine GIF oder Bild von dort herunter, wo es sich befindet.
- **Update-Prüfungen:** `github.com`: wohin die Adresse der "neuesten Version" dieses Repositories zeigt (das ist die neueste Version) und der direkte Download-Link der Datei, wenn Sie auf Aktualisieren drücken. GitHub zählt keines von beidem gegen sein stündliches Limit; wenn es jemals "zu viele" anzeigt, teilt Ihnen die App mit, wann Sie es erneut versuchen können.
- **Seite öffnen:** öffnet sie in Ihrem Browser, nur wenn Sie darauf klicken.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Zeigen Sie die aGoldenHub-Leiste am unteren Rand der App an** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese geht. Beides sind
  einfache Links: nichts wird geladen oder gesendet, bis Sie auf einen klicken.

Dies ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analyse und keinen Log-Server. Ein Claude-API-Schlüssel, falls Sie einen hinzufügen, verbleibt auf Ihrem Gerät und wird nur an `api.anthropic.com` gesendet (jede Suche kostet ein wenig auf Ihrem eigenen Claude Console-Konto).

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster im Look der App. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up-Fenster innerhalb der App informiert Sie vorher darüber, was passiert: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf Nach Updates suchen drücke** – die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich selbst) und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows um Administratorrechte (Windows zeigt eine eigene Frage an) zu bitten und diese Kopie zu schließen; nichts anderes wird ausgeführt. **Nein** lässt alles unverändert.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein Kontrollkästchen **Nicht erneut fragen**: Wenn Sie dieses aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können es wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über ein solches Kontrollkästchen; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragen jedes Mal.

## Selbst nachprüfen

- **The code:** alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Built by GitHub:** jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jede Version nennt den Commit und verlinkt zum genauen Build.
- **Signed attestations:** GitHub signiert einen Nachweis, welche Build-Datei erstellt wurde. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden.
- **Selber bauen:** Forken Sie das Repository und führen Sie den Workflow *Apps erstellen* aus oder auf Ihrem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen Ihre Favoriten, Ihre Schlüssel und Ihre gespeicherten Suchanfragen, zusammen mit den Einstellungen. **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren das Kontrollkästchen unten.

**In der App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis Sie sie öffnen). Drücken Sie dreimal auf eine Schaltfläche, dann fragt die App noch einmal nach und zeigt genau, was gelöscht und was beibehalten wird; nichts passiert, bis Sie Ja sagen.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start von Windows (Linux: bei der Anmeldung), und zeigt Ihnen dann,
  wo sich die .exe befindet (sie wird ebenfalls gelöscht, aber nur, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenReaction.exe` dort, wo Sie sie gespeichert haben, dann `C:\Users\<you>\aGolden\aGoldenReaction`
(ihr `Files`-Ordner enthält, was Sie gespeichert haben: behalten Sie ihn, wenn Sie ihn behalten möchten). Wenn Sie *Starten mit Windows* aktiviert haben, deaktivieren Sie es zuerst.

**Linux:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenReaction.AppImage`, dann `~/aGolden/aGoldenReaction`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie die Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen.

## Notes

- Windows 10 / 11 (64-Bit) und Linux (64-Bit). Noch keine Android-Version.
- Die Quellen haben ihre eigenen Nutzungsbedingungen; die App öffnet ihre normalen Suchseiten (oder ihre API mit Ihrem eigenen Schlüssel), genau wie Sie es tun würden. Eine Website, die ihre Seiten ändert, kann diese Quelle blockieren, bis die App aktualisiert wird.
- Schlüssel, die Sie hinzufügen (Claude, Klipy, GIPHY), bleiben auf Ihrem Gerät und werden nur an den jeweiligen Dienst gesendet.
- Ein Hobbyprojekt, wie es ist, ohne Gewährleistung.
- Einen Fehler gefunden? [Öffnen Sie ein Issue](../../issues/new/choose) (halten Sie persönliche Daten davon fern). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet auch die geänderten Dateien seit der vorherigen Version auf, mit einem Link zum zeilenweisen Vergleich.

## Licence

[MIT](LICENSE).

## About

Finden Sie schnell Reaktions-GIFs und -Bilder, speichern Sie Favoriten und fügen Sie sie in Discord ein. Windows und Linux. Kein Konto, keine Nachverfolgung.
