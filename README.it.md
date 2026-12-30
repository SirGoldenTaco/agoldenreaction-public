<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

Trova rapidamente la GIF o l'immagine di reazione giusta, salva i tuoi preferiti e incollali in Discord. Per Windows e Linux.

Gratuito e open source. I download vengono generati dal codice presente in questo repository da GitHub e puoi verificarlo tu stesso (vedi [Verifica tu stesso](#checking-it-yourself)).

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero restare in inglese o risultare un po' rigide. Le correzioni sono benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Language** la modifica in qualsiasi momento: un menu che puoi piegare, con una casella di ricerca, in cui ogni lingua è scritta con il proprio nome. Tutto il testo è all'interno dell'app (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Trova"></a><br><b>Trova</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato)"></a><br><b>Impostazioni (tutto disattivato)</b></td></tr>
</table>

<sub>Le screenshot mostrano l'interfaccia dell'app creata da questo codice (il piccolo etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono state scattate). Non è presente una screenshot dei risultati di ricerca volutamente: mostrerebbero le foto di altre persone.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso le impostazioni: un percorso di passaggi a cui puoi saltare, con le impostazioni di ogni passaggio come grandi card, indicando cosa hai modificato e **Annulla** accanto, con Indietro e Avanti sempre visibili. Niente cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto com'è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra di nuovo. **Importa impostazioni da un'altra app aGolden** (disattivato all'inizio, mostrato solo quando un'altra app aGolden su questo computer ha salvato il suo aspetto) copia il tema, la lingua, la barra aGoldenHub e gli interruttori Finestra di quell'app; niente lascia il computer. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che X e Esci chiedano prima.

Per cercare, attiva almeno una sorgente (**Impostazioni → Sorgenti**) e **Internet** (**Impostazioni → AI/Internet**): entrambi partono disattivati.

## Cosa fa

- **Cerca con le tue parole** ("surprised pikachu", "me when the build finally passes"), per GIF, immagini o entrambi.
- **Sorgenti che scegli tu:** **Tenor**, **il web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) e **Klipy** o **GIPHY** con la tua chiave gratuita. **Nessuna è attiva all'inizio**: scegli le sorgenti in *Impostazioni → Sorgenti*.
- **La mia cartella (facoltativa, disattivata):** una cartella con le tue immagini e GIF di reazione (Impostazioni → Sorgenti, tre livelli di profondità). Quelle il cui nome file corrisponde alle tue parole vengono mostrate sotto *Dalla mia cartella*. Il contenuto non viene modificato né inviato da nessuna parte.
- **Ricerca sicura:** i risultati per adulti restano esclusi a meno che non attivi *Mostra risultati per adulti* (disattivato).
- **Internet (Impostazioni → AI/Internet, disattivato all'inizio):** mentre è disattivato, nulla nell'app va online tranne i controlli degli aggiornamenti (che hanno i loro interruttori), quindi una ricerca richiede che sia attivo. Disattivarlo per primo mostra cosa si ferma.
- **✦ Ricerca AI (facoltativa, AI inizia su Off):** in **Impostazioni → AI/Internet → Chi risponde ✨**, scegli **Claude** (la tua chiave), **OpenRouter** (la tua chiave), **Altro servizio** (un indirizzo e una chiave compatibili con OpenAI che digiti) o **Su questo PC (Ollama)** (nulla lascia il tuo computer), poi attiva **✦ Ricerca AI**. L'AI trasforma ciò che descrivi nelle ricerche giuste e nei nomi dei meme, poi esamina i candidati e mette i veri corrispondenti in cima, con poche parole sul perché. Con un servizio a pagamento paghi quel servizio, per ricerca. Più opzioni possono essere spuntate: in tal caso ogni ricerca chiede quale di esse risponde. Le sue risposte vengono conservate per una settimana su questo dispositivo, quindi la stessa ricerca di nuovo non costa nulla (*Dimentica le risposte conservate dell'AI* le elimina). Mentre l'AI è su Off, nessun pulsante ✦ viene mostrato e nulla viene mai inviato a un'AI.
- **Aprire una** mostra l'immagine accanto ai risultati con i suoi pulsanti: ← → vanno a quella precedente o successiva, Enter la copia per Discord, e puoi trascinare l'immagine direttamente in Discord. **Più simili a questa** cerca a partire dal suo nome. **Mood rapidi** (Impostazioni → Cerca, disattivato) aggiunge ricerche con un solo tocco sotto la casella di ricerca (Sì, No, Ridi, Scosso…).
- **Poi:** **Copia per Discord** mette il file stesso negli appunti (Ctrl+V in Discord lo carica, ancora animato; su Linux questo richiede `wl-clipboard` o `xclip`, altrimenti viene copiato il suo link e l'app lo indica). **Salva**lo, tienilo nei **Preferiti** (✕ ne rimuove uno) o **Copia link**.
- **Limite di caricamento di Discord** (Impostazioni → Discord: 10, 50 o 500 MB, 10 all'inizio): una GIF aperta indica se rientra, **Rientra in Discord** esclude quelle note per essere troppo pesanti, e **Riduci per Discord** (disattivato) copia la versione più leggera offerta dal sito (Tenor, Klipy e GIPHY ne hanno una), o il link se non c'è. L'app non ricodifica le GIF.
- **Preferiti come scaffali:** uno per ogni collezione che crei, con tag e una ricerca tra nomi, tag e collezioni. **Conta i preferiti che uso** (Impostazioni → Preferiti, disattivato) aggiunge gli scaffali Più usati e Usati di recente; conta solo su questo dispositivo (*Dimentica i conteggi* li elimina).
- **Ricorda le mie ricerche (facoltativa, disattivata):** le tue ultime ricerche sotto la casella di ricerca, solo su questo dispositivo (✕ ne dimentica una, Cancella tutto le dimentica tutte). Disattivato: nulla viene conservato dopo una ricerca. Disattivarlo chiede se dimenticare quelle conservate.
- **Riproduci GIF nei risultati (facoltativa, disattivata):** disattivato, i risultati restano immagini statiche finché non punti a una (meno dati). Una GIF o immagine che non può essere caricata dice *Impossibile caricare*.
- **Aggiornamenti:** *Controlla aggiornamenti* (il pulsante in alto) apre una schermata con ogni passaggio; ciò che sta accadendo ora resta in cima. *Controlla aggiornamenti all'avvio dell'app*, *Installa subito quando premo Controlla aggiornamenti* e *Chiudi la schermata degli aggiornamenti da sola* (Impostazioni → Aggiornamenti) sono facoltativi (disattivati). Un download di aggiornamento interrotto, che non è un programma, o che non sta su un disco pieno viene rifiutato e dice perché.
- **Backup (facoltativa, disattivata):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'app (le tue chiavi solo in una copia bloccata con una password) va nei luoghi che scegli: **una cartella** (le cartelle di OneDrive, Google Drive o Dropbox funzionano anche), **una chiavetta USB** (copiata quando è collegata) o **WebDAV / Nextcloud** (solo mentre Internet è attivo), a ogni modifica, una volta al giorno o solo quando premi. **Blocca con una password** crittografa la copia (AES-256-GCM, chiave dalla tua password con scrypt); **Confronta** mostra cosa cambierebbe una copia e **Ripristina** la ripristina. Le copie sono conservate in `C:\Users\<you>\aGolden\aGoldenReaction\Backups` (Linux `~/aGolden/aGoldenReaction/Backups`) e nei luoghi che hai scelto.
- **Log:** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB, un file più vecchio conservato; Reset lo svuota). Nulla viene inviato. **Esporta i miei log** (Impostazioni → Log) salva una copia con i dettagli personali rimossi prima (il tuo nome utente, il nome di questo computer, la tua cartella home, indirizzi e-mail e internet, chiavi) e la mostra prima che tu la salvi.
- **Il tuo aspetto:** lo stesso aspetto delle altre app aGolden: le schede come una riga di pulsanti uniti nella riga superiore, Impostazioni a destra. Su una finestra larga Impostazioni è una lavagna: ogni gruppo una card in 2 o 3 colonne, una ricerca in cima (trova anche corrispondenze approssimative), Aggiornamenti e la Zona di pericolo in fondo. **Dove si trova l'app** mostra il .exe (AppImage) con **Mostra** e **Sposta…** (Avvia con Windows e le scorciatoie lo seguono). Temi Chiaro, Scuro e AMOLED, dimensione del testo, movimento (all'inizio disattivato), opzioni della tray e *Avvia con Windows* (Linux: *Avvia quando accedo*), tutti disattivati. Su Linux l'icona della tray richiede il supporto AppIndicator (su GNOME, un'estensione).
- **Testo grande e finestre strette:** la dimensione del testo è lo zoom reale della finestra; la riga superiore resta una riga (le cose dell'app si accorciano prima, poi Controlla aggiornamenti e Impostazioni diventano icone), e pop-up, messaggi e Impostazioni restano dentro la finestra.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda.

**Tutto parte spento.** All'apertura, ogni sorgente e ogni interruttore in Impostazioni è spento, **Internet** parte spento e **Chi risponde ✨** parte su **Off**, e l'app non va online finché non attivi Internet e avvii una ricerca, oppure premi *Verifica aggiornamenti*. Il tema segue l'impostazione chiaro / scuro del tuo dispositivo finché non ne scegli uno.

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenReaction.exe`** dalla [ultima release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Esegui il file. Non è necessario installare nulla.
3. Il file non è firmato digitalmente (un costo che si ripete ogni anno), quindi Windows potrebbe visualizzare il messaggio *"Windows ha protetto il tuo PC"*: clicca su **Altre informazioni → Esegui comunque**. Per verificare che il file sia stato effettivamente compilato da questo codice, consulta [Verifica personale](#checking-it-yourself).

### Linux (64-bit)
> **Il file per Linux per ora non è disponibile.** Quello della versione 1.11 è stato rimosso il 22 dicembre 2026 perché uno di circa 70 antivirus lo ha segnalato. Sembra un falso allarme, ma resta rimosso finché la causa non sarà trovata e corretta. I passaggi qui sotto funzioneranno di nuovo quando tornerà. [Dettagli](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11).

1. Scarica **`aGoldenReaction.AppImage`** dalla [ultima release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Rendilo eseguibile: tasto destro → Proprietà → *Consenti esecuzione file come programma*, oppure `chmod +x aGoldenReaction.AppImage`.
3. Aprilo. Niente da installare, nessun diritto di amministratore. Se non si apre, avvialo da un terminale per capire il motivo; alcuni sistemi richiedono FUSE 2 per gli AppImage (Ubuntu 24.04 o versioni successive: `sudo apt install libfuse2t64`).

Non esiste ancora una versione per Android. Oppure installala da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) una volta che sarà disponibile.

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: ciò che l'app conserva si trova nella sua cartella dedicata (vedi [Dove conserva i dati](#where-it-keeps-things)), mai accanto ad essa.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in un'unica cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (le sue impostazioni, i Preferiti, le risposte conservate dall'IA, le tue chiavi se le aggiungi, crittografate, e `logs` con i suoi errori; le tue ricerche solo se attivi questa opzione), `Files` (ciò che salvi, a meno che tu non scelga un'altra cartella), `Backups` (solo se attivi il Backup) e, se l'app ha bisogno di un programma ausiliario, `bin` (verificato tramite SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenReaction`.
- **Il .exe (o AppImage) può trovarsi in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende dalla sua posizione. Non si
  sposta mai da solo.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una sola volta da `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella files usata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo). Una chiave Claude di una versione precedente non viene trasferita: aggiungila di nuovo in Impostazioni → AI/Internet.
- **Le chiavi e le password (le tue chiavi IA, le tue chiavi Klipy e GIPHY, e le password WebDAV e Backup) sono conservate in modo crittografato:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  keyring di sistema (senza keyring: solo mentre l'app è in esecuzione, quindi dovrai reinserirla la volta successiva).
  Una chiave conservata in testo semplice da una versione precedente viene crittografata al primo utilizzo.
- **L'IA parte su Off e Internet parte spento.** Finché non selezioni un'IA in Impostazioni → AI/Internet, nessun pulsante ✦ viene mostrato in nessuna parte dell'app e nulla viene mai inviato a un'IA.

**Impostazioni → Cambia…** seleziona un'altra cartella; **Usa il predefinito** torna indietro. Quando la modifichi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); tutto il resto in quella cartella rimane al suo posto, e se non c'è nulla di suo, non viene posta alcuna domanda. Impostazioni → **Cartella di questa app** → **Apri** mostra la cartella dove conserva tutto, e **Dove si trova l'app** → **Mostra** mostra il .exe (AppImage) stesso. **Sposta…** mette il .exe (AppImage) in una cartella che scegli, dopo aver chiesto: Avvio con Windows e i tuoi collegamenti a esso lo seguono, l'app si riavvia da lì e la vecchia copia viene eliminata. Null'altro si sposta.

## Cosa tocca sul tuo PC

### Windows
| | |
|---|---|
| **Reads** | Le sue impostazioni. **My folder**, solo se ne selezioni una: i nomi e le dimensioni delle immagini e delle GIF al suo interno (fino a tre livelli di profondità), e quelle i cui nomi corrispondono alle tue parole, per mostrarle. Nulla al suo interno viene modificato. L'**avvio configurazione** cerca l'aspetto salvato (`Settings\look.json`: tema, lingua, barra aGoldenHub, interruttori finestra) di altre app aGolden in `C:\Users\<you>\aGolden`, per offrire **Porta impostazioni da un'altra app aGolden**; non viene letto nulla di altro da esse. |
| **Notes from aGoldenHub** | Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Impostazioni`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, o da una seconda copia di questa app quando scegli la sua **Force close** (la copia aperta si chiude quindi nel modo normale), e `raise.txt`, lasciato da aGoldenHub quando clicchi l'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche una nota residua all'avvio. Nulla viene inviato online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (impostazioni, preferiti, le tue chiavi se le aggiungi, le risposte conservate dell'IA, il suo registro degli errori in `logs`, e `look.json` con il suo tema, lingua, barra aGoldenHub e interruttori finestra per l'avvio configurazione di un'altra app aGolden; le tue ricerche solo se lo attivi) e ciò che salvi in `C:\Users\<you>\aGolden\aGoldenReaction\Files` (o la cartella che scegli). Backup, solo se lo attivi: le sue copie in `Backups` e nei luoghi che hai scelto. Per **Copia per Discord** e per trascinare un file fuori: una copia di quel singolo file nella tua cartella temporanea (`%TEMP%\aGoldenReaction`), rimossa dopo due giorni. Durante l'installazione di un aggiornamento da te scelto: il nuovo `.exe` accanto a quello vecchio, sostituito in loco. |
| **Changes to Windows** | Solo se attivi *Avvia con Windows*: una voce nell'elenco di avvio del tuo utente (Gestione attività → App di avvio), rimossa quando lo disattivi. Solo se premi **Move…** (Dove si trova l'app): i tuoi collegamenti al .exe (Desktop, menu Start, barra delle applicazioni) vengono puntati alla nuova posizione. |
| **Administrator rights** | Mai richiesti. |

### Linux
| | |
|---|---|
| **Reads** | Le sue impostazioni. **My folder**, solo se ne scegli una (come su Windows). Il **start setup** cerca l'aspetto salvato (`Settings/look.json`) di altre app aGolden in `~/aGolden`, per offrire **Bring settings from another aGolden app**; non legge nulla di altro loro. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (impostazioni, Preferiti, le tue chiavi se le aggiungi, le risposte conservate dell'IA, il suo registro degli errori in `logs` e `look.json`; le tue ricerche solo se lo attivi) e ciò che salvi in `~/aGolden/aGoldenReaction/Files` (o la cartella che scegli). Backup, solo se lo attivi: le sue copie in `Backups` e nei luoghi che hai scelto. Per **Copia per Discord** e per trascinare un file fuori: una copia di quel singolo file nella cartella temporanea (`/tmp/aGoldenReaction` sulla maggior parte dei sistemi), rimossa dopo due giorni. Durante l'installazione di un aggiornamento da te scelto: il nuovo `.AppImage` viene scaricato accanto a quello in esecuzione e rinominato al suo posto. |
| **Changes to your system** | Solo se attivi *Start when I sign in*: un file in `~/.config/autostart`, rimosso quando lo disattivi (**Move…** lo punta verso la nuova posizione). |
| **Administrator rights** | Mai richiesti. |

## Cosa invia su internet

**Da solo:** nulla. Non viene caricato nulla da internet all'avvio (il controllo ortografico è disattivato). Controlla gli aggiornamenti solo quando premi *Controlla aggiornamenti*, oppure ogni volta che si apre se attivi *Controlla aggiornamenti all'avvio dell'app*. Non si installa mai da solo: premi Aggiorna, a meno che non attivi *Installa subito quando premo Controlla aggiornamenti* (in tal caso un controllo avviato da te installa ciò che trova).

**Internet** (Impostazioni → AI/Internet) parte spento: mentre è spento, nulla di quanto segue va online (solo i controlli degli aggiornamenti, che hanno i propri interruttori, e un'AI **Su questo PC (Ollama)**, che non lascia mai il tuo computer). Tutto il resto avviene solo quando Internet è acceso e usi la funzione:

- **Una ricerca** (solo quando ne avvii una): **le tue parole** vengono inviate alle fonti che hai attivato: `tenor.com` (la sua pagina di ricerca), `www.bing.com` (Bing Immagini), `www.reddit.com`, `api.klipy.com` (con la tua chiave Klipy), `api.giphy.com` (con la tua chiave GIPHY). Le GIF e immagini che rispondono vengono caricate da dove si trovano. Quei siti vedono il tuo indirizzo IP, come per qualsiasi ricerca. Le richieste a Reddit dichiarano di provenire da aGoldenReaction; le altre usano un normale nome di browser.
- **✦ Ricerca AI** (solo se selezioni un'AI in Impostazioni → AI/Internet, che parte su Off, e attivi ✦ Ricerca AI): le tue parole e piccoli fotogrammi statici di fino a 40 candidati vengono inviati all'AI che hai scelto, con la tua chiave. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Altro servizio:** l'indirizzo che hai digitato; **Su questo PC (Ollama):** `127.0.0.1:11434`, che non lascia mai il tuo computer. Con più opzioni selezionate, ogni ricerca chiede quale risponde.
- **Copia per Discord / Salva / trascinamento di un elemento:** scarica quella specifica GIF o immagine da dove si trova (quella aperta viene recuperata un momento dopo che la apri, così può essere trascinata). Con **Riduci per Discord** attivo, un file oltre il limite è la copia più leggera dallo stesso sito.
- **WebDAV / Nextcloud**, solo se hai attivato il Backup con una posizione WebDAV e Internet è acceso: la copia di backup, all'indirizzo che hai digitato, con il nome utente e la password che hai fornito.
- **Controlli degli aggiornamenti:** `github.com`: dove punta l'indirizzo della "release più recente" di questo repository (cioè la versione più recente), e il link di download diretto del file quando premi Aggiorna. GitHub non conta nessuno dei due contro il suo limite orario; se mai dice "troppi", l'app ti dice l'ora in cui riprovare.
- **Apri la pagina:** la apre nel tuo browser, solo quando la clicchi.

- **La scheda e la barra di aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra di aGoldenHub in basso nell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambe sono
  semplici link: nulla viene caricato o inviato finché non si fa clic su uno di essi.

Questa è l'elenco completo degli indirizzi nel codice. Non ci sono account, pubblicità, analisi né server di log: il registro degli errori rimane sul tuo computer. Una chiave AI, se ne aggiungi una, rimane sul tuo dispositivo e viene inviata solo al servizio a cui appartiene (con una a pagamento, ogni ricerca comporta un piccolo costo sul tuo account lì).

## Finestre pop-up e comandi

Ogni domanda e messaggio è un pop-up dell'app, con il suo aspetto. Una finestra di comando viene mostrata solo in due casi, e un pop-up in-app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiornamento forzato** o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende che l'app si chiuda, sostituisce la vecchia .exe con la nuova versione, riapre l'app e si chiude da solo) e per **Reimposta l'app** / **Disinstalla** nella Zona di pericolo (completa l'operazione una volta chiusa l'app).

**Forza chiusura** (offerta quando si apre una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, un pop-up lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito nient'altro. **No** lascia tutto come sta.

Disattivando **Internet** o impostando l'IA su **Off**, viene prima mostrato un pop-up con tutto ciò che si arresta in questa app. **Sposta…** (Dove si trova l'app) chiede prima, mostrando da dove a dove.

La domanda **Uscire …?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e Impostazioni lo riattiva. Nessun altro pop-up ha una casella del genere; la Zona di pericolo e qualsiasi operazione che sposti o elimini file chiede ogni volta.

## Verificalo tu stesso

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release viene generata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e fornisce un link alla build esatta.
- **Attestazioni firmate:** GitHub firma un record che indica quale build ha creato ciascun file. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 and VirusTotal:** ogni release elenca l'SHA-256 di ciascun file e collega la sua scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha un indirizzo a cui inviare log o report.
- **Compila tu stesso:** fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuoverlo

> ⚠️ **Reset the app** e **Uninstall** non possono essere annullati: eliminano i tuoi Preferiti, le tue chiavi e le tue ricerche memorizzate, insieme alle sue impostazioni e al suo registro degli errori. **I file che hai salvato restano** a meno che non spunti la casella qui sotto, e così anche le copie di Backup (`Backups`, e le posizioni che hai scelto): eliminali tu stesso se vuoi che spariscano.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegato finché non lo apri). Premi un pulsante 3 volte, poi l'app
chiede una volta in più e mostra esattamente cosa va via e cosa resta; non succede nulla a meno che tu non dica Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, i suoi collegamenti e l'avvio con Windows (Linux: all'accesso), poi ti dice
  dove si trova il .exe (viene eliminato anche quello solo se si trova all'interno della cartella dell'app; altrimenti eliminalo tu stesso).
  **I file che hai salvato restano**, a meno che non spunti **Also delete my saved files (N files, X MB)** (non spuntato all'inizio). Una cartella che
  hai scelto tu resta sempre. La cartella dell'app viene rimossa solo se non resta nulla al suo interno.

**A mano:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenReaction.exe` ovunque l'abbia messo, poi `C:\Users\<you>\aGolden\aGoldenReaction`
(la sua cartella `Files` contiene ciò che hai salvato: tienila se la vuoi). Se hai attivato *Start with Windows*, disattivalo prima.

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenReaction.AppImage`, poi `~/aGolden/aGoldenReaction`. Se hai attivato *Start when I sign in*,
disattivalo prima (oppure elimina il suo file in `~/.config/autostart`). Una chiave conservata nel tuo keyring di sistema resta lì finché non la rimuovi
con l'app del keyring del tuo desktop.

## Note

- Windows 10 / 11 (64-bit) e Linux (64-bit). Non è ancora disponibile una versione per Android.
- Le fonti hanno i propri termini di utilizzo; l'app apre le loro normali pagine di ricerca (o la loro API con la tua chiave), nello stesso modo in cui lo faresti tu. Un sito che modifica le proprie pagine potrebbe interrompere quella fonte fino all'aggiornamento dell'app.
- Le chiavi che aggiungi (le tue chiavi AI, Klipy, GIPHY) rimangono sul tuo dispositivo e vengono inviate solo al rispettivo servizio.
- Un progetto hobbistico, fornito così com'è, senza garanzie.
- Hai trovato un bug? [Apri un issue](../../issues/new/choose) (evita di includere dettagli personali). Un problema di sicurezza? Consulta [SECURITY.md](.github/SECURITY.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Ogni rilascio elenca anche i file modificati rispetto al precedente, con un link al confronto riga per riga.

## Licenza

[MIT](LICENSE).

## Informazioni

Trova rapidamente GIF e immagini di reazione, salva i preferiti e incollali in Discord. Windows e Linux. Nessun account, nessun tracciamento.
