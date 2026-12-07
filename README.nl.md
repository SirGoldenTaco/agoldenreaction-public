<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenReaction

Vind snel de juiste reactie GIF of afbeelding, bewaar je favorieten en plak deze in Discord. Voor Windows en Linux.

Gratis en open source. De downloads worden gebouwd vanuit de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Controleer het zelf](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven staan of wat stijfjes lezen. Correcties zijn welkom (open een issue).

De app opent in de taal van uw apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat u kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Zoeken</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Instellingen (alles uit)</b></td></tr>
</table>

<sub>De screenshots zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web* label naast de naam geeft de preview-modus aan waarin ze zijn gemaakt). Er is geen screenshot van zoekresultaten, omdat deze foto's van andere mensen zouden tonen.</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Start setup** elke instelling, één scherm per keer. Er verandert niets tenzij je het verandert; **Sla de start setup over** laat alles zoals het is, en Instellingen → Start setup → **Voer de start setup opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## Wat het doet

- **Search in your own words** ("surprised pikachu", "me when the build finally passes"), voor GIFs, afbeeldingen of beide.
- **Bronnen die je kiest:** **Tenor**, **het web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs), en **Klipy** of **GIPHY** met je eigen gratis sleutel. **Geen enkele staat standaard aan**: kies ze in *Settings → Sources*.
- **Veilige zoekopdracht:** inhoud voor volwassenen blijft uitgesloten, tenzij je *Toon inhoud voor volwassenen* inschakelt (uit).
- **Claude (optioneel, uit):** met je eigen Claude API-sleutel, zet Claude wat je beschrijft om in de juiste zoekopdrachten en memenamen, bekijkt vervolgens de kandidaten en plaatst de echte matches bovenaan. Je betaalt Anthropic hiervoor, per zoekopdracht. De antwoorden worden een week op dit apparaat bewaard, dus dezelfde zoekopdracht opnieuw kost niets (*Vergeet de bewaarde antwoorden van Claude* verwijdert ze).
- **AI blijft uit het zicht totdat je het wilt.** Settings → **Toon AI-functies** staat standaard uit: totdat je het inschakelt, wordt er nergens in de app iets over AI getoond, staat elke AI-instelling uit en wordt er nooit iets naar een AI gestuurd.
- **Dan:** **Kopieer voor Discord** plaatst het bestand zelf op het klembord (Ctrl+V in Discord uploadt het, nog steeds geanimeerd; op Linux is `wl-clipboard` of `xclip` nodig, anders wordt de link gekopieerd en laat de app dit weten). **Opslaan**, bewaar het in **Favorieten** (✕ verwijdert er één), of **Link kopiëren**.
- **Mijn zoekopdrachten onthouden (optioneel, uit):** je laatste zoekopdrachten onder het zoekvak, alleen op dit apparaat (✕ vergeet er één, Alles wissen vergeet ze allemaal). Uit: er wordt niets bewaard na een zoekopdracht. Het uitschakelen vraagt of je de bewaarde zoekopdrachten wilt vergeten.
- **GIFs afspelen in de resultaten (optioneel, uit):** uit, resultaten zijn stilstaande afbeeldingen totdat je naar er een wijst (minder data). Een GIF of afbeelding die niet kan worden geladen, zegt *Kon niet laden*.
- **Updates:** *Controleer op updates* (de knop bovenaan). *Controleer op updates wanneer de app opent* en *Installeer direct wanneer ik op Controleer op updates druk* (Settings → Updates) zijn optioneel (uit).
- **Jouw uiterlijk:** Licht, Donker en AMOLED-thema's, tekstgrootte, systeemvakopties en *Start met Windows* (Linux: *Start wanneer ik inlog*), allemaal uit. Op Linux heeft het systeemvak-icoon AppIndicator-ondersteuning nodig (op GNOME, een extensie).

**Alles staat standaard uit.** Elke bron en elke schakelaar in Instellingen staat de eerste keer dat je het opent uit, en de app gaat niet online totdat je een zoekopdracht start of op *Controleer op updates* drukt. Het thema volgt de licht/donker-instelling van je apparaat totdat je er een kiest.

## Downloaden en uitvoeren

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenReaction.exe`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Voer het uit. Er hoeft niets geïnstalleerd te worden.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan zeggen *"Windows heeft je PC beschermd"*: klik **Meer informatie → Desondanks uitvoeren**. Om er zeker van te zijn dat het bestand echt van deze code is gebouwd, zie [Controleer het zelf](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenReaction.AppImage`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Maak het uitvoerbaar: rechtsklik → Eigenschappen → *Sta toe om bestand als programma uit te voeren*, of `chmod +x aGoldenReaction.AppImage`.
3. Open het. Er hoeft niets geïnstalleerd te worden, geen beheerdersrechten nodig. Als het niet opent, start het dan vanaf een terminal om te zien waarom; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

Er is nog geen Android-versie. Of installeer het vanaf [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) zodra het daar vermeld staat.

De .exe en de AppImage draaien vanaf elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (de instellingen, Favorieten, bewaarde antwoorden van Claude, je sleutels als je die toevoegt; je zoekopdrachten alleen als je dat inschakelt), `Files` (wat je opslaat, tenzij je een andere map kiest) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde pc heeft zijn eigen map.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenReaction`.
- **Het .exe (of AppImage) kan in elke map staan** en je kunt het op elk moment verplaatsen: er hangt niets af van de locatie. Het verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden één keer verplaatst van `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een map met bestanden die een eerdere versie gebruikte en die nog bestanden bevat, blijft gebruikt worden (er wordt niets automatisch verplaatst).
- **Sleutels (je Claude, Klipy en GIPHY sleutels) worden versleuteld bewaard:** op Windows met de eigen beveiliging van Windows voor je account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen terwijl de app draait, dus je moet het de volgende keer opnieuw invoeren).
  Een sleutel die in een eerdere versie in platte tekst werd bewaard, wordt de eerste keer dat deze wordt gelezen versleuteld.

**Settings → Wijzigen…** kiest een andere map; **Gebruik de standaard** keert terug. Wanneer je het wijzigt, vraagt de app of je wilt verplaatsen wat er al is opgeslagen: er wordt niets verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van de app zelf in staat, wordt er niets gevraagd. Settings → **Map van deze app** → **Openen** laat zien waar de app zelf staat.

## Waar het je PC aanraakt

### Windows
| | |
|---|---|
| **Leest** | Niets van jou buiten zijn eigen instellingen om. |
| **Notities van aGoldenHub** | Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiedossiers in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij bijwerkt, de-installeert of de app sluit, of door een tweede kopie van deze app wanneer je daar **Geforceerd sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets van; hij verwijdert ook een achtergebleven notitie bij het opstarten. Niets gaat online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (instellingen, Favorieten, je toetsen als je die toevoegt, bewaarde antwoorden van Claude; je zoekopdrachten alleen als je dat inschakelt) en wat je opslaat in `C:\Users\<you>\aGolden\aGoldenReaction\Files` (of de map die je kiest). Tijdens een door jou gekozen update: de nieuwe `.exe` naast de oude, die ter plaatse wordt verwisseld. |
| **Wijzigingen aan Windows** | Alleen als je *Opstarten met Windows* inschakelt: één vermelding in de opstartlijst van je gebruiker (Taakbeheer → Opstartapps), verwijderd wanneer je het uitschakelt. |
| **Administratorrechten** | Nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | Niets van jou buiten zijn eigen instellingen. |
| **Schrijft** | `~/aGolden/aGoldenReaction/Settings` (instellingen, Favorieten, je sleutels als je die toevoegt, bewaarde antwoorden van Claude; je zoekopdrachten alleen als je dat inschakelt) en wat je opslaat in `~/aGolden/aGoldenReaction/Files` (of de map die je kiest). Tijdens een update die je kiest: wordt de nieuwe `.AppImage` naast de huidige gedownload en overgeschreven. |
| **Wijzigingen aan je systeem** | Alleen als je *Start bij inloggen* inschakelt: één bestand in `~/.config/autostart`, verwijderd wanneer je het uitschakelt. |
| **Administratorrechten** | Nooit gevraagd. |

## Wat het via het internet verstuurt

**Op zichzelf:** niets. Er wordt niets van het internet geladen wanneer het opent (de spellingcontrole staat uit). Het controleert alleen op updates wanneer je op *Controleer op updates* drukt, of elke keer dat het opent als je *Controleer op updates bij het openen van de app* inschakelt. Het installeert nooit vanzelf: je drukt op Bijwerken, tenzij je *Direct installeren wanneer ik op Controleer op updates druk* inschakelt (dan installeert een controle die je start wat het vindt).

Alles anders gebeurt alleen wanneer je de functie gebruikt:

- **Een zoekopdracht** (alleen wanneer je er een start): **je woorden** gaan naar de bronnen die je hebt ingeschakeld: `tenor.com` (de zoekpagina ervan), `www.bing.com` (Bing Afbeeldingen), `www.reddit.com`, `api.klipy.com` (met je Klipy-sleutel), `api.giphy.com` (met je GIPHY-sleutel). De GIF's en afbeeldingen die ze beantwoorden worden geladen van waar ze zijn. Die sites zien je IP-adres, zoals bij elke zoekopdracht. Verzoeken naar Reddit vermelden dat ze van aGoldenReaction komen; de anderen gebruiken een normale browsernaam.
- **Claude (optioneel, uit):** alleen als je het inschakelt en je sleutel toevoegt: je woorden, en kleine stilstaande beelden van maximaal 40 kandidaten, gaan naar `api.anthropic.com`.
- **Kopiëren voor Discord / Opslaan:** downloadt die ene GIF of afbeelding van waar het is.
- **Updatecontroles:** `github.com`: waar het adres van de "nieuwste release" van deze repo naar verwijst (dat is de nieuwste versie), en de directe downloadlink van het bestand wanneer je op Bijwerken drukt. GitHub telt geen van beide mee voor de uurgrens; als het ooit zegt "te veel", laat de app je weten wanneer je het opnieuw kunt proberen.
- **Open de pagina:** opent deze in je browser, alleen wanneer je erop klikt.

- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub-balk onderaan de app** (aanvankelijk uitgeschakeld) voegt een balk toe die erdoorheen gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je op een klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analyses en geen logserver. Een Claude API-sleutel, als je die toevoegt, blijft op je apparaat en gaat alleen naar `api.anthropic.com` (elke zoekopdracht kost een beetje op je eigen Claude Console-account).

## Pop-ups en opdrachtvensters

Elke vraag en elk bericht is een eigen pop-up van de app, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens de installatie van een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**: de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één open staat): als het open exemplaar als administrator draait en Windows weigert het te sluiten, geeft een pop-up dit aan en vraagt het eerst. Pas na **Ja** start de app één keer Windows PowerShell zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert vragen elke keer.

## Zelf controleren

- **The code:** alles waar de app op draait staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 en VirusTotal:** bij elke release worden de SHA-256 hashes van alle bestanden vermeld en een link naar de VirusTotal scan (ongeveer 70 antivirus engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.
- **Zelf bouwen:** fork de repo en voer de *Build apps* workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset de app** en **Verwijderen** kunnen niet ongedaan worden: ze verwijderen je Favorieten, je toetsen en je onthouden zoekopdrachten, samen met de instellingen. **Bestanden die je hebt opgeslagen blijven behouden** tenzij je de onderstaande optie aanvinkt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt tot je het opent). Druk 3 keer op een knop, dan vraagt de app het nog een keer en laat precies zien wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset de app** leegt de `Settings` map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten van Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (deze wordt ook verwijderd als hij zich in de map van de app bevindt; anders moet je hem zelf verwijderen).
  **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenReaction.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenReaction`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je hem wilt behouden). Als je *Starten met Windows* hebt ingeschakeld, schakel dit dan eerst uit.

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenReaction.AppImage`, en vervolgens `~/aGolden/aGoldenReaction`. Als je *Starten bij inloggen* hebt ingeschakeld,
schakel dit dan eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar staan totdat je hem verwijdert met de keyring-app van je desktopomgeving.

## Notes

- Windows 10 / 11 (64-bit) en Linux (64-bit). Nog geen Android-versie.
- De bronnen hebben hun eigen gebruiksvoorwaarden; de app opent hun normale zoekpagina's (of hun API met je eigen key), op dezelfde manier als jij dat zou doen. Een site die zijn pagina's wijzigt, kan die bron blokkeren totdat de app is bijgewerkt.
- Keys die je toevoegt (Claude, Klipy, GIPHY) blijven op je apparaat en gaan alleen naar hun eigen service.
- Een hobbyproject, aangeboden zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens buiten beschouwing). Een beveiligingsprobleem? Bekijk [SECURITY.md](.github/SECURITY.md).

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de gewijzigde bestanden sinds de vorige versie, met een link naar de regel-voor-regel vergelijking.

## Licence

[MIT](LICENSE).

## About

Zoek snel naar reactie GIF's en afbeeldingen, bewaar favorieten en plak ze in Discord. Windows en Linux. Geen account, geen tracking.
