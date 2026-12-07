<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenReaction

Trova velocemente la GIF o l'immagine di reazione giusta, salva i tuoi preferiti e incollala su Discord. Per Windows e Linux.

Gratuito e open source. I download sono creati dal codice in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Verificalo tu stesso](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero rimanere in inglese o risultare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Settings → Language** la modifica in
qualsiasi momento: un menu pieghevole, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno dell'app stessa
(`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="(L1)"> <img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"> <img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>Gli screenshot rappresentano l'interfaccia dell'app creata con questo codice (la piccola etichetta *Web* accanto al nome indica la modalità di anteprima in cui sono stati scattati). Non c'è uno screenshot dei risultati di ricerca di proposito: mostrerebbe immagini di altre persone.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto invariato e Impostazioni → Configurazione iniziale → **Esegui nuovamente la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che la X e Uscita chiedano conferma prima di chiudere.

## Cosa fa

- **Cerca con le tue parole** ("sorpreso pikachu", "io quando la build finalmente passa"), per GIF, immagini o entrambi.
- **Fonti che scegli:** **Tenor**, **il web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs), e **Klipy** o **GIPHY** con la tua chiave gratuita. **Nessuna è attiva all'inizio**: selezionale in *Impostazioni → Fonti*.
- **Ricerca sicura:** i risultati per adulti rimangono esclusi a meno che tu non attivi *Mostra risultati per adulti* (disattivato).
- **Claude (opzionale, disattivato):** con la tua chiave API Claude, Claude trasforma ciò che descrivi nelle ricerche e nei nomi dei meme corretti, quindi esamina i candidati e mette le corrispondenze reali al primo posto. Paghi Anthropic per questo, per ogni ricerca. Le sue risposte vengono conservate per una settimana su questo dispositivo, quindi la stessa ricerca successiva non costa nulla (*Dimentica le risposte salvate di Claude* le cancella).
- **L'AI rimane fuori dalla vista finché non vuoi.** Impostazioni → **Mostra funzionalità AI** inizia disattivato: finché non lo attivi, nulla relativo all'AI viene visualizzato da nessuna parte nell'app, ogni impostazione AI è disattivata e nulla viene mai inviato a un'AI.
- **Poi:** **Copia per Discord** mette il file stesso negli appunti (Ctrl+V in Discord lo carica, ancora animato; su Linux richiede `wl-clipboard` o `xclip`, altrimenti viene copiato il link e l'app lo indica). **Salva** l'immagine, conservala in **Preferiti** (✕ ne rimuove uno), o **Copia link**.
- **Ricorda le mie ricerche (opzionale, disattivato):** le tue ultime ricerche sotto la casella di ricerca, solo su questo dispositivo (✕ le dimentica, Cancella tutto le dimentica tutte). Disattivato: nulla viene conservato dopo una ricerca. Disattivandolo ti viene chiesto se dimenticare quelle conservate.
- **Riproduci le GIF nei risultati (opzionale, disattivato):** disattivato, i risultati sono immagini fisse finché non ne punti una (meno dati). Una GIF o un'immagine che non può essere caricata dice *Impossibile caricare*.
- **Aggiornamenti:** *Controlla aggiornamenti* (il pulsante in alto). *Controlla aggiornamenti all'apertura dell'app* e *Installa subito quando premo Controlla aggiornamenti* (Impostazioni → Aggiornamenti) sono opzionali (disattivati).
- **Il tuo aspetto:** temi Chiaro, Scuro e AMOLED, dimensione del testo, opzioni della barra delle applicazioni e *Avvia con Windows* (Linux: *Avvia quando effettuo l'accesso*), tutto disattivato. Su Linux l'icona della barra delle applicazioni richiede il supporto AppIndicator (su GNOME, un'estensione).

**Tutto inizia disattivato.** Ogni fonte e ogni interruttore nelle Impostazioni sono disattivati la prima volta che lo apri, e l'app non si connette a Internet finché non inizi una ricerca o premi *Controlla aggiornamenti*. Il tema segue l'impostazione chiara/scura del tuo dispositivo finché non ne scegli uno.

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenReaction.exe`** dall'[ultima versione](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Esegui il file. Non è necessaria alcuna installazione.
3. Il file non è firmato digitalmente (questo costa denaro ogni anno), quindi Windows potrebbe mostrare *"Windows ha protetto il tuo PC"*: clicca **Maggiori informazioni → Esegui comunque**. Per essere sicuro che il file sia stato effettivamente compilato da questo codice, consulta [Verificalo tu stesso](#checking-it-yourself).

### Linux (64-bit)
1. Scarica **`aGoldenReaction.AppImage`** dall'[ultima versione](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Rendilo eseguibile: clic destro → Proprietà → *Consenti l'esecuzione del file come programma*, oppure `chmod +x aGoldenReaction.AppImage`.
3. Aprilo. Non è necessaria alcuna installazione, né privilegi di amministratore. Se non si apre, avvialo da un terminale per capire perché; alcuni sistemi necessitano di FUSE 2 per le AppImage (Ubuntu 24.04 o successivo: `sudo apt install libfuse2t64`).

Non è ancora disponibile una versione per Android. Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) una volta che sarà disponibile.

I file .exe e AppImage possono essere eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: i dati dell'app vengono salvati nella
sua cartella (vedi [Dove salva i dati](#where-it-keeps-things)), mai accanto ad essa.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva è in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (le sue impostazioni, Preferiti, le risposte salvate di Claude, le tue chiavi se le aggiungi; le tue ricerche solo se attivi questa opzione), `Files` (ciò che salvi, a meno che tu non scelga un'altra cartella) e, se l'app necessita di un programma di supporto, `bin` (verificato con il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenReaction`.
- **L' .exe (o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella Files utilizzata da una versione precedente che contiene ancora
  file continua ad essere utilizzata (nulla si sposta da solo).
- **Le chiavi (le tue chiavi Claude, Klipy e GIPHY) sono salvate in forma crittografata:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  portachiavi di sistema (senza portachiavi: solo durante l'esecuzione dell'app, quindi dovrai reinserirla la prossima volta).
  Una chiave in testo semplice da una versione precedente viene crittografata la prima volta che viene letta.

**Settings → Cambia…** seleziona un'altra cartella; **Usa l'impostazione predefinita** torna indietro. Quando la cambi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella rimane, e se non contiene nulla di suo, non viene chiesto nulla. Settings → **Cartella dell'app** → **Apri** mostra dove si trova l'app stessa.

## Cosa tocca sul tuo PC

### Windows
| | |
|---|---|
| **Letture** | Nulla al di fuori delle sue impostazioni. |
| **Note da aGoldenHub** | Mentre l'app è in esecuzione, controlla circa due volte al secondo la presenza di due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, oppure da una seconda copia di questa app quando scegli **Forza chiusura** (la copia aperta si chiude quindi normalmente), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (si porta in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche un residuo all'avvio. Nulla viene inviato online. |
| **Scritture** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (impostazioni, Preferiti, le tue chiavi se le aggiungi, le risposte salvate di Claude; le tue ricerche solo se attivi questa opzione) e ciò che salvi in `C:\Users\<you>\aGolden\aGoldenReaction\Files` (o la cartella che scegli). Durante un aggiornamento scelto dall'utente: il nuovo `.exe` accanto a quello vecchio, sostituito al suo posto. |
| **Modifiche a Windows** | Solo se attivi *Avvia con Windows*: una voce nella lista di avvio del tuo utente (Task Manager → App di avvio), rimossa quando lo disattivi. |
| **Diritti di amministratore** | Mai richiesti. |

### Linux
| | |
|---|---|
| **Reads** | Nulla dei tuoi dati al di fuori delle sue impostazioni. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (impostazioni, Preferiti, le tue chiavi se le aggiungi, le risposte salvate di Claude; le tue ricerche solo se attivi questa opzione) e ciò che salvi in `~/aGolden/aGoldenReaction/Files` (o nella cartella che scegli). Durante un aggiornamento che scegli: la nuova `.AppImage` viene scaricata accanto a quella in esecuzione e la sovrascrive. |
| **Changes to your system** | Solo se attivi *Avvia all'accesso*: un file in `~/.config/autostart`, rimosso quando lo disattivi. |
| **Administrator rights** | Non richiesti mai. |

## Cosa invia tramite internet

**Di per sé:** nulla. Non viene caricato nulla da internet all'apertura (il correttore ortografico è disattivato). Controlla gli aggiornamenti solo quando premi *Verifica aggiornamenti*, o ogni volta che si apre se attivi *Verifica aggiornamenti all'apertura dell'app*. Non si installa da solo: premi Aggiorna, a meno che tu non attivi *Installa subito quando premo Verifica aggiornamenti* (in tal caso, un controllo che avvii installa ciò che trova).

Tutto il resto avviene solo quando utilizzi la funzione:

- **Una ricerca** (solo quando la inizi): **le tue parole** vengono inviate alle fonti che hai attivato: `tenor.com` (la sua pagina di ricerca), `www.bing.com` (Immagini Bing), `www.reddit.com`, `api.klipy.com` (con la tua chiave Klipy), `api.giphy.com` (con la tua chiave GIPHY). Le GIF e le immagini che rispondono vengono caricate da dove provengono. Questi siti vedono il tuo indirizzo IP, come per qualsiasi ricerca. Le richieste a Reddit indicano che provengono da aGoldenReaction; gli altri utilizzano un nome browser normale.
- **Claude (opzionale, disattivato):** solo se lo attivi e aggiungi la tua chiave: le tue parole e piccoli fotogrammi statici di massimo 40 candidati vengono inviati a `api.anthropic.com`.
- **Copia per Discord / Salva:** scarica quella GIF o immagine da dove si trova.
- **Controlli aggiornamenti:** `github.com`: dove punta l'indirizzo "ultima versione" di questo repository (cioè l'ultima versione), e il link di download diretto del file quando premi Aggiorna. GitHub non conta nessuno dei due ai fini del limite orario; se dovesse mai dire "troppe richieste", l'app ti indica quando riprovare.
- **Apri la pagina:** la apre nel tuo browser, solo quando ci clicchi sopra.

- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app aGolden pubbliche, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambi sono
  link semplici: nulla viene caricato o inviato finché non ne clicchi uno.

Questa è la lista completa degli indirizzi nel codice. Non ci sono account, pubblicità, analisi o server di log. Una chiave API Claude, se ne aggiungi una, rimane sul tuo dispositivo e viene inviata solo a `api.anthropic.com` (ogni ricerca costa un piccolo importo sul tuo account Claude Console).

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna alla v…**, **Aggiorna forzatamente**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: selezionandola e premendo **Esci**, disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verificalo tu stesso

- **The code:** tutto il codice su cui si basa l'app è in questo repository (`desktop/` e `web/`).
- **Built by GitHub:** ogni release è creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e rimanda alla build esatta.
- **Signed attestations:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'SHA-256 di ogni file e collega la scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.
- **Compilalo tu stesso:** clona il repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Ripristina l'app** e **Disinstalla** non possono essere annullate: cancellano i tuoi Preferiti, le tue chiavi e le tue ricerche memorizzate, insieme alle impostazioni. **I file che hai salvato rimangono** a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
ti chiede di nuovo e mostra esattamente cosa va e cosa rimane; nulla accade a meno che tu non dica Sì.

- **Ripristina l'app** svuota la sua cartella `Settings` e la riapre.
- **Disinstalla** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e l'avvio con Windows (Linux: all'accesso), quindi ti
  indica dove si trova il file .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti, eliminalo tu stesso).
  **I file che hai salvato rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata all'inizio). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app viene eliminata solo se non è rimasto nulla al suo interno.

**Manualmente:**

**Windows:** Chiudila (anche dalla barra delle applicazioni) ed elimina `aGoldenReaction.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenReaction`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima.

**Linux:** Chiudila (anche dalla barra delle applicazioni) ed elimina `aGoldenReaction.AppImage`, quindi `~/aGolden/aGoldenReaction`. Se hai attivato *Avvia all'accesso*,
disattivala prima (o elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi
con l'app portachiavi del tuo desktop.

## Notes

- Windows 10 / 11 (64-bit) e Linux (64-bit). Nessuna versione Android per ora.
- Le fonti hanno i propri termini di utilizzo; l'app apre le loro normali pagine di ricerca (o la loro API con la tua chiave), come faresti tu. Un sito che modifica le sue pagine può interrompere quella fonte finché l'app non viene aggiornata.
- Le chiavi che aggiungi (Claude, Klipy, GIPHY) rimangono sul tuo dispositivo e vanno solo al loro servizio.
- Un progetto hobby, fornito così com'è, senza garanzia.
- Trovato un bug? [Apri un'issue](../../issues/new/choose) (evita di includere dettagli personali). Un problema di sicurezza? Consulta [SECURITY.md](.github/SECURITY.md).

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md). Ogni release elenca anche i file modificati rispetto a quello precedente, con un link al confronto riga per riga.

## Licence

[MIT](LICENSE).

## About

Trova GIF e immagini di reazione velocemente, conserva i preferiti e incollali su Discord. Windows e Linux. Nessun account, nessun tracciamento.
