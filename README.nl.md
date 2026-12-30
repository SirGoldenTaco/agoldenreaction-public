<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

Zoek snel de juiste reactie-GIF of afbeelding, bewaar je favorieten en plak ze in Discord. Voor Windows en Linux.

Gratis en open source. De downloads worden gebouwd vanuit de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Zelf controleren](#checking-it-yourself)).

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens
gecontroleerd: enkele regels kunnen in het Engels blijven of wat stijf overkomen. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt vouwen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt geschreven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Zoeken"></a><br><b>Zoeken</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Instellingen (allemaal uit)"></a><br><b>Instellingen (allemaal uit)</b></td></tr>
</table>

<sub>De schermafbeeldingen zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web*-label naast de naam is de voorschouwmodus waarin ze zijn gemaakt). Er is opzettelijk geen schermafbeelding van zoekresultaten: die zouden foto's van andere mensen tonen.</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), gaat een korte **Start setup** door de instellingen: een pad van stappen waar je doorheen kunt springen, met de instellingen van elke stap als grote kaarten, met wat je hebt gewijzigd en **Ongedaan maken** ernaast, en Terug en Volgende altijd zichtbaar. Er verandert niets tenzij jij het wijzigt; **Start setup overslaan** laat alles zoals het is, en Instellingen → Start setup → **Start setup opnieuw uitvoeren** toont het opnieuw. **Instellingen overnemen uit een andere aGolden-app** (standaard uit, alleen getoond wanneer een andere aGolden-app op deze computer zijn uiterlijk heeft opgeslagen) kopieert het thema, de taal, de aGoldenHub-balk en de vensterschakelaars van die app; niets verlaat de computer. **Vragen voor afsluiten** (Instellingen, uit) zorgt ervoor dat het X-icoon en Afsluiten eerst vragen.

Om te zoeken, schakel je ten minste één bron in (**Instellingen → Bronnen**) en **Internet** (**Instellingen → AI/Internet**): beide staan standaard uit.

## Wat het doet

- **Zoek in je eigen woorden** ("surprised pikachu", "me when the build finally passes"), voor GIF's, foto's of beide.
- **Bronnen die jij kiest:** **Tenor**, **het web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) en **Klipy** of **GIPHY** met je eigen gratis sleutel. **Geen enkele staat standaard aan**: kies ze in *Instellingen → Bronnen*.
- **Mijn map (optioneel, uit):** een map met je eigen reactiefoto's en GIF's (Instellingen → Bronnen, drie niveaus diep). De items waarvan de bestandsnaam overeenkomt met je woorden, verschijnen onder *Uit mijn map*. Er wordt niets in gewijzigd of ergens naartoe verzonden.
- **Veilige zoekopdrachten:** volwassen inhoud blijft verborgen tenzij je *Volwassen inhoud tonen* aanzet (uit).
- **Internet (Instellingen → AI/Internet, standaard uit):** terwijl dit uit staat, gaat niets in de app online, behalve updatecontroles (die hebben hun eigen schakelaars), dus een zoekopdracht vereist dat dit aan staat. Als je het eerst uitzet, zie je wat er stopt.
- **✦ AI-zoekopdrachten (optioneel, AI staat standaard op Uit):** in **Instellingen → AI/Internet → Wie antwoordt ✨**, kies je **Claude** (je eigen sleutel), **OpenRouter** (je eigen sleutel), **Andere dienst** (een OpenAI-compatibel adres en sleutel die je intypt) of **Op deze PC (Ollama)** (niets verlaat je computer), en zet je daarna **✦ AI-zoekopdrachten** aan. De AI vertaalt wat je beschrijft naar de juiste zoekopdrachten en memenamen, bekijkt dan de kandidaten en zet de echte matches bovenaan, met een paar woorden over waarom. Bij een betaalde dienst betaal je die dienst, per zoekopdracht. Meerdere kunnen worden aangevinkt: dan vraagt elke zoekopdracht welke dienst antwoordt. De antwoorden worden een week op dit apparaat bewaard, zodat dezelfde zoekopdracht opnieuw niets kost (*Vergeet de bewaarde AI-antwoorden* wist ze). Zolang AI op Uit staat, verschijnt er geen ✦-knop en wordt er nooit iets naar een AI verzonden.
- **Een item openen** toont het naast de resultaten met de knoppen: ← → gaat naar het vorige of volgende item, Enter kopieert het voor Discord, en je kunt de foto rechtstreeks naar Discord slepen. **Meer als dit** zoekt op basis van de naam. **Snelle stemmingen** (Instellingen → Zoeken, uit) voegt zoekopdrachten met één druk toe onder het zoekvak (Ja, Nee, Lachen, Verbaasd…).
- **Daarna:** **Kopieer voor Discord** plaatst het bestand zelf op het klembord (Ctrl+V in Discord laadt het op, nog steeds geanimeerd; op Linux is hiervoor `wl-clipboard` of `xclip` nodig, anders wordt de link gekopieerd en geeft de app dit aan). **Opslaan**, bewaren in **Favorieten** (✕ verwijdert er één) of **Link kopiëren**.
- **Uploadlimiet van Discord** (Instellingen → Discord: 10, 50 of 500 MB, standaard 10): een geopende GIF geeft aan of deze past, **Past in Discord** laat de items die bekend zijn als te zwaar weg, en **Verkleinen voor Discord** (uit) kopieert de lichtere versie die de site aanbiedt (Tenor, Klipy en GIPHY hebben er een), of de link als er geen is. De app codeert GIF's niet opnieuw.
- **Favorieten als planken:** één per collectie die je maakt, met tags en een zoekfunctie over namen, tags en collecties. **Tel de favorieten die ik gebruik** (Instellingen → Favorieten, uit) voegt de planken Meest gebruikt en Recent gebruikt toe; het telt alleen op dit apparaat (*Vergeet de tellingen* wist ze).
- **Mijn zoekopdrachten onthouden (optioneel, uit):** je laatste zoekopdrachten onder het zoekvak, alleen op dit apparaat (✕ vergeet er één, Alles wissen vergeet ze allemaal). Uit: er wordt niets bewaard na een zoekopdracht. Als je het uitzet, wordt gevraagd of de bewaarde zoekopdrachten moeten worden vergeten.
- **GIF's afspelen in de resultaten (optioneel, uit):** uit, zijn resultaten statische afbeeldingen totdat je er één aanwijst (minder data). Een GIF of afbeelding die niet kan worden geladen, toont *Kon niet laden*.
- **Updates:** *Controleer op updates* (de knop bovenaan) opent een scherm met elke stap; wat er nu gebeurt, blijft bovenaan staan. *Controleer op updates bij het openen van de app*, *Installeer direct wanneer ik op Controleer op updates druk* en *Sluit het updatescherm vanzelf* (Instellingen → Updates) zijn optioneel (uit). Een update-download die wordt afgebroken, geen programma is, of niet past op een vol disk, wordt geweigerd en het waarom wordt aangegeven.
- **Back-up (optioneel, uit):** het bewaaricon naast Instellingen. Een kopie van de app-instellingen (je sleutels alleen in een kopie die is vergrendeld met een wachtwoord) gaat naar de locaties die je kiest: **een map** (OneDrive-, Google Drive- of Dropbox-mappen werken ook), **een USB-stick** (gekopieerd wanneer deze is aangesloten) of **WebDAV / Nextcloud** (alleen terwijl Internet aan staat), bij elke wijziging, een keer per dag of alleen wanneer je drukt. **Vergrendelen met een wachtwoord** versleutelt de kopie (AES-256-GCM, sleutel afgeleid van je wachtwoord met scrypt); **Vergelijken** toont wat een kopie zou wijzigen en **Terughalen** herstelt het. Kopieën worden bewaard in `C:\Users\<you>\aGolden\aGoldenReaction\Backups` (Linux `~/aGolden/aGoldenReaction/Backups`) en de locaties die je hebt gekozen.
- **Logboeken:** de app bewaart een korte lijst met zijn eigen fouten alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB, één oudere bestand wordt bewaard; Reset leegt het). Er wordt niets verzonden. **Mijn logboeken exporteren** (Instellingen → Logboeken) bewaart een kopie waarbij persoonlijke gegevens eerst zijn verwijderd (je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen, sleutels) en toont deze voordat je hem opslaat.
- **Je uiterlijk:** hetzelfde uiterlijk als de andere aGolden-apps: de tabs als één rij aaneengesloten knoppen in de bovenste rij, Instellingen rechts. In een breed venster is Instellingen een paneel: elke groep een kaart in 2 of 3 kolommen, één zoekbalk bovenaan (vindt ook nabije matches), Updates en het Gevaarzone-gedeelte onderaan. **Waar de app staat** toont de .exe (AppImage) met **Weergeven** en **Verplaatsen…** (Start met Windows en de snelkoppelingen volgen dit). Lichte, Donkere en AMOLED-thema's, tekstgrootte, beweging (in het begin uit), systeemvakopties en *Start met Windows* (Linux: *Start wanneer ik inlog*), allemaal uit. Op Linux heeft het systeemvakpictogram AppIndicator-ondersteuning nodig (op GNOME, een extensie).
- **Grote tekst en smalle vensters:** tekstgrootte is de echte zoom van het venster; de bovenste rij blijft één rij (de eigen elementen van de app worden eerst verkort, dan worden Controleer op updates en Instellingen iconen), en pop-ups, berichten en Instellingen blijven binnen het venster.
- **Touchscreens:** veeg naar links of rechts om van tab te wisselen.

**Alles begint uitgeschakeld.** Elke bron en elke schakelaar in Instellingen staat de eerste keer dat je de app opent uit, **Internet** begint uitgeschakeld en **Wie antwoordt ✨** begint op **Uit**, en de app gaat niet online totdat je Internet inschakelt en een zoekopdracht start, of op *Controleer op updates* drukt. Het thema volgt de lichte / donkere instelling van je apparaat totdat je er een kiest.

## Downloaden en starten

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenReaction.exe`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Voer het uit. Er hoeft niets geïnstalleerd te worden.
3. Het bestand is niet code-gesigneerd (dat kost elk jaar geld), dus Windows kan *"Windows heeft je pc beschermd"* tonen: klik op **Meer info → Alsnog uitvoeren**. Om zeker te zijn dat het bestand echt is gebouwd uit deze code, zie [Zelf controleren](#checking-it-yourself).

### Linux (64-bit)
> **Het Linux-bestand is voorlopig weggehaald.** Dat van versie 1.11 is op 22 december 2026 weggehaald, omdat een van de ongeveer 70 virusscanners het heeft gemeld. Het lijkt vals alarm, maar het blijft weg tot de oorzaak gevonden en opgelost is. De stappen hieronder werken weer zodra het terug is. [Details](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11).

1. Download **`aGoldenReaction.AppImage`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Maak het uitvoerbaar: rechtermuisknop → Eigenschappen → *Bestand als programma uitvoeren*, of `chmod +x aGoldenReaction.AppImage`.
3. Open het. Niets te installeren, geen administratieve rechten nodig. Als het niet opent, start het dan vanuit een terminal om te zien waarom; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

Nog geen Android-versie. Of installeer het vanuit [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) zodra het daar staat.

De .exe en de AppImage werken vanuit elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het zijn gegevens bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (de instellingen, Favorieten, de bewaarde antwoorden van de AI, je sleutels als je die toevoegt, versleuteld, en `logs` met de eigen fouten; je zoekopdrachten alleen als je dat aanzet), `Files` (wat je opslaat, tenzij je een andere map kiest), `Backups` (alleen als je Backup aanzet) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd op de SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan deze openen, dus elk account op een gedeelde PC heeft de zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenReaction`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: niets hangt af van de locatie. Hij verplaatst zichzelf nooit.
- **Kom je van een eerdere versie:** de instellingen worden één keer hierheen verplaatst vanuit `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  de oude map wordt alleen verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en nog bestanden bevat, blijft in gebruik (niets verplaatst zichzelf). Een Claude-sleutel van een eerdere versie wordt niet overgenomen: voeg hem opnieuw toe in Instellingen → AI/Internet.
- **Sleutels en wachtwoorden (je AI-sleutels, je Klipy- en GIPHY-sleutels, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert hem de volgende keer opnieuw in).
  Eén die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat hij wordt gelezen.
- **AI start op Uit en Internet staat uit.** Totdat je een AI kiest in Instellingen → AI/Internet, verschijnt er nergens in de app een ✦-knop en wordt er nooit iets naar een AI gestuurd.

**Instellingen → Wijzig…** kiest een andere map; **Gebruik de standaard** gaat terug. Als je het wijzigt, vraagt de app of wat al is opgeslagen moet worden verplaatst: niets verplaatst uit een map die je hebt gekozen (alleen uit de eigen Files-map); alles anders in die map blijft staan, en als er niets van de app zelf is, wordt er niets gevraagd. Instellingen → **De map van deze app** → **Openen** toont de map waar alles wordt bewaard, en **Waar de app staat** → **Weergeven** toont de .exe (AppImage) zelf. **Verplaatsen…** zet de .exe (AppImage) in een map die je kiest, na het stellen van vragen: Start met Windows en je snelkoppelingen volgen hem, de app herstart vanaf daar en de oude kopie wordt verwijderd. Niets anders verplaatst.

## Wat het op je pc aanraakt

### Windows
| | |
|---|---|
| **Leest** | Eigen instellingen. **Mijn map**, alleen als je er een kiest: de namen en groottes van de afbeeldingen en GIF's erin (drie niveaus diep), en degenen waarvan de namen overeenkomen met je woorden, om ze te tonen. Er wordt niets in gewijzigd. De **startopzet** zoekt naar de opgeslagen weergave (`Settings\look.json`: thema, taal, aGoldenHub-balk, Window-schakelaars) van andere aGolden-apps in `C:\Users\<you>\aGolden`, om **Instellingen overnemen van een andere aGolden-app** aan te bieden; er wordt niets anders van hun apps gelezen. |
| **Notities van aGoldenHub** | Terwijl de app draait, zoekt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Instellingen`-map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app als je daar **Force close** kiest (de open kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub als je de app daar klikt terwijl deze al open is (die komt dan naar voren). De app verwijdert de notitie en leest niets eruit; het verwijdert ook een achtergebleven notitie bij het opstarten. Er gaat niets online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (instellingen, Favorieten, je sleutels als je die toevoegt, de bewaarde antwoorden van de AI, de foutlog in `logs`, en `look.json` met het thema, de taal, de aGoldenHub-balk en de Window-schakelaars voor de startopzet van een andere aGolden-app; je zoekopdrachten alleen als je dat inschakelt) en wat je opslaat in `C:\Users\<you>\aGolden\aGoldenReaction\Files` (of de map die je kiest). Back-up, alleen als je dat inschakelt: de kopieën in `Backups` en op de door jou gekozen locaties. Voor **Kopieer voor Discord** en het slepen van één bestand eruit: een kopie van dat ene bestand in je tijdelijke map (`%TEMP%\aGoldenReaction`), verwijderd na twee dagen. Terwijl een door jou gekozen bijwerking wordt geïnstalleerd: de nieuwe `.exe` naast de oude, ter plaatse verwisseld. |
| **Wijzigingen aan Windows** | Alleen als je *Start met Windows* inschakelt: één item in de opstartlijst van je gebruiker (Taakbeheer → Opstartapps), verwijderd als je het uitschakelt. Alleen als je op **Verplaatsen…** (Waar de app staat) drukt: je snelkoppelingen naar de .exe (Bureaublad, Startmenu, taakbalk) worden naar de nieuwe locatie verwezen. |
| **Beheerdersrechten** | Worden nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | Zijn eigen instellingen. **Mijn map**, alleen als je er een kiest (zoals op Windows). De **startopstelling** zoekt naar de opgeslagen weergave (`Settings/look.json`) van andere aGolden-apps in `~/aGolden`, om **Instellingen overnemen van een andere aGolden-app** aan te bieden; er wordt niets anders van hun apps gelezen. |
| **Schrijft** | `~/aGolden/aGoldenReaction/Settings` (instellingen, Favorieten, je sleutels als je die toevoegt, de bewaarde antwoorden van de AI, zijn foutlogboek in `logs` en `look.json`; je zoekopdrachten alleen als je dat inschakelt) en wat je opslaat in `~/aGolden/aGoldenReaction/Files` (of de map die je kiest). Back-up, alleen als je dat inschakelt: zijn kopieën in `Backups` en op de locaties die je hebt gekozen. Voor **Kopieer voor Discord** en het slepen van één bestand eruit: een kopie van dat ene bestand in de tijdelijke map (`/tmp/aGoldenReaction` op de meeste systemen), verwijderd na twee dagen. Terwijl een door jou gekozen update wordt geïnstalleerd: de nieuwe `.AppImage` wordt gedownload naast de versie die je draait en daarover hernoemd. |
| **Wijzigingen aan je systeem** | Alleen als je *Start bij aanmelden* inschakelt: één bestand in `~/.config/autostart`, verwijderd wanneer je het uitschakelt (**Verplaatsen…** wijst het naar de nieuwe locatie). |
| **Beheerdersrechten** | Worden nooit gevraagd. |

## Wat het via internet verstuurt

**Op zichzelf:** niets. Er wordt niets van internet geladen bij het openen (de spellingscontrole staat uit). Het controleert alleen op updates als je op *Controleer op updates* drukt, of elke keer bij het openen als je *Controleer op updates bij het openen van de app* aanzet. Het installeert nooit vanzelf: je drukt op Bijwerken, tenzij je *Installeer direct als ik op Controleer op updates druk* aanzet (dan installeert een controle die je start wat het vindt).

**Internet** (Instellingen → AI/Internet) staat standaard uit: terwijl het uit staat, gaat niets hieronder online (alleen updatecontroles, die hun eigen schakelaars hebben, en een AI **Op deze PC (Ollama)**, die je computer nooit verlaat). Alles andere gebeurt alleen als Internet aan staat en je de functie gebruikt:

- **Een zoekopdracht** (alleen als je er een start): **jouw woorden** gaan naar de bronnen die je aanzette: `tenor.com` (de zoekpagina), `www.bing.com` (Bing Afbeeldingen), `www.reddit.com`, `api.klipy.com` (met je Klipy-sleutel), `api.giphy.com` (met je GIPHY-sleutel). De GIF's en afbeeldingen waarmee ze antwoorden, worden geladen van waar ze staan. Die sites zien je IP-adres, zoals bij elke zoekopdracht. Verzoeken naar Reddit zeggen dat ze van aGoldenReaction komen; de anderen gebruiken een normale browsernaam.
- **✦ AI-zoekopdracht** (alleen als je een AI kiest in Instellingen → AI/Internet, die standaard op Uit staat, en ✦ AI-zoekopdracht aanzet): jouw woorden, en kleine stilstaande beelden van maximaal 40 kandidaten, gaan naar de AI die je koos, met je sleutel. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Andere dienst:** het adres dat je typte; **Op deze PC (Ollama):** `127.0.0.1:11434`, die je computer nooit verlaat. Met meerdere aangevinkt, vraagt elke zoekopdracht welke er antwoordt.
- **Kopieer voor Discord / Opslaan / er één uit slepen:** downloadt die ene GIF of afbeelding van waar die staat (een geopende wordt een moment nadat je hem opent gehaald, zodat hij gesleept kan worden). Met **Verklein voor Discord** aan, is een bestand boven de limiet de lichtere kopie van dezelfde site.
- **WebDAV / Nextcloud**, alleen als je Back-up met een WebDAV-locatie aanzette en Internet aan staat: de back-upkopie, naar het adres dat je typte, met de gebruikersnaam en het wachtwoord die je gaf.
- **Updatecontroles:** `github.com`: waar het adres van de "nieuwste release" van deze repo naartoe wijst (dat is de nieuwste versie), en de gewone downloadlink van het bestand als je op Bijwerken drukt. GitHub telt geen van beide tegen de uurlimiet; als het ooit "te veel" zegt, vertelt de app je het tijdstip om het opnieuw te proberen.
- **Open de pagina:** opent die in je browser, alleen als je erop klikt.

- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **De aGoldenHub-balk onderaan de app tonen** (standaard uit) voegt een balk toe die door deze apps gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analytics en geen logserver: de foutlog blijft op je computer. Een AI-sleutel, als je er een toevoegt, blijft op je apparaat en gaat alleen naar de service waartoe deze behoort (bij een betaalde sleutel kost elke zoekopdracht een klein bedrag op je eigen account daar).

## Pop-ups en commando-vensters

Elke vraag en melding is een eigen pop-up van de app, in de eigen stijl. Een commandovenster verschijnt alleen in twee gevallen, en een in-app pop-up geeft dat eerst aan, met wat het doet: terwijl een update wordt geïnstalleerd (**Bijwerken naar v…**, **Force update**, of **Direct installeren wanneer ik op Controleer op updates druk**: het eigen commandoprompt van Windows wacht tot de app is gesloten, plaatst de nieuwe versie ter vervanging van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in het Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Force close** (biedt zich aan wanneer u een tweede exemplaar opent terwijl er al één open is): als het open exemplaar als beheerder wordt uitgevoerd en Windows het sluiten weigert, verschijnt er een pop-up met die mededeling en wordt er eerst om bevestiging gevraagd. Pas na **Ja** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont hierbij zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

Als u **Internet** uitschakelt of AI op **Uit** zet, verschijnt er eerst een pop-up met alles wat in deze app stopt. **Verplaatsen…** (Waar de app staat) vraagt eerst, en toont van waar naar waar.

De vraag **Afsluiten …?** (getoond wanneer **Vragen vóór afsluiten** is ingeschakeld) bevat een **Niet opnieuw vragen**-vakje: als u dit vakje aan vinkt en op **Afsluiten** drukt, wordt **Vragen vóór afsluiten** uitgeschakeld, en Instellingen schakelt het weer in. Geen ander pop-upvenster heeft zo'n vakje; het Gevaarzone-gedeelte en alles dat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 and VirusTotal:** elke release bevat de SHA-256 van elk bestand en een link naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Geen logserver:** de app heeft geen adres om logs of rapporten naar te sturen.
- **Zelf bouwen:** fork de repo en voer de *Build apps*-workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Het verwijderen

> ⚠️ **App resetten** en **Verwijderen** kunnen niet ongedaan worden gemaakt: ze verwijderen je Favorieten, je sleutels en je onthouden zoekopdrachten, inclusief de instellingen en de foutlog. **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je het vakje hieronder aanvinkt, en ook de kopieën van Backup blijven behouden (`Backups`, en de locaties die je hebt gekozen): verwijder ze zelf als je ze niet meer wilt.

**Via de app:** Instellingen → **Gevarenzone** (donkerrood, ingeklapt totdat je het opent). Druk 3 keer op een knop, daarna
vraagt de app nog een keer om bevestiging en toont precies wat er wordt verwijderd en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **App resetten** leegt de `Settings`-map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings`- en `bin`-mappen, de snelkoppelingen en het opstarten met Windows (Linux: bij aanmelden), en vertelt je
  waar de .exe zich bevindt (deze wordt alleen ook verwijderd als deze zich in de map van de app bevindt; anders verwijder je deze zelf).
  **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die
  je zelf hebt gekozen, blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in overblijft.

**Handmatig:**

**Windows:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenReaction.exe` waar je deze ook hebt geplaatst, daarna `C:\Users\<you>\aGolden\aGoldenReaction`
(de `Files`-map bevat wat je hebt opgeslagen: behoud deze als je dit wilt). Als je *Start met Windows* hebt ingeschakeld, schakel dit dan eerst uit.

**Linux:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenReaction.AppImage`, daarna `~/aGolden/aGoldenReaction`. Als je *Start wanneer ik me aanmeld* hebt ingeschakeld,
schakel dit dan eerst uit (of verwijder het bijbehorende bestand in `~/.config/autostart`). Een sleutel die in je systeemkeyring is opgeslagen, blijft daar totdat je deze
verwijdert met de keyring-app van je desktop.

## Opmerkingen

- Windows 10 / 11 (64-bit) en Linux (64-bit). Nog geen Android-versie.
- De bronnen hebben hun eigen gebruiksvoorwaarden; de app opent hun normale zoekpagina's (of hun API met je eigen sleutel), op dezelfde manier als jij dat zou doen. Een site die zijn pagina's wijzigt, kan die bron stoppen totdat de app is bijgewerkt.
- Sleutels die je toevoegt (je AI-sleutels, Klipy, GIPHY) blijven op je apparaat en gaan alleen naar hun eigen dienst.
- Een hobbyproject, verstrekt zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Zie [SECURITY.md](.github/SECURITY.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de bestanden die sinds de vorige release zijn gewijzigd, met een link naar de regelsgewijze vergelijking.

## Licentie

[MIT](LICENSE).

## Over

Zoek snel reactie-GIF's en afbeeldingen, bewaar favorieten en plak ze in Discord. Windows en Linux. Geen account, geen tracking.
