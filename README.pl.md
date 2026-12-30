<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

Znajdź odpowiedni reakcyjny GIF lub obrazek szybko, zachowaj swoje ulubione i wklej go w Discord. Dla Windows i Linux.

Darmowy i open source. Pliki do pobrania są budowane z kodu w tym repozytorium przez GitHub, a możesz to sam sprawdzić (zobacz [Sprawdzenie samodzielnie](#checking-it-yourself)).

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wszystkie oprócz angielskiego zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie
sprawdzone: kilka linijek może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz problem).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go obsługuje, w przeciwnym razie w języku angielskim. **Ustawienia → Język** pozwala go zmienić w dowolnym momencie: to zwijane menu z polem wyszukiwania, w którym każdy język jest zapisany własną nazwą. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Znajdź"></a><br><b>Znajdź</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Ustawienia (wszystko wyłączone)"></a><br><b>Ustawienia (wszystko wyłączone)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony na podstawie tego kodu (mała etykieta *Web* obok nazwy to tryb podglądu, w którym zostały wykonane). Zrzut wyników wyszukiwania został celowo pominięty: pokazałby zdjęcia innych osób.</sub>

## Pierwsze uruchomienie

Przy pierwszym uruchomieniu (oraz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez ustawienia: to ścieżka kroków, po której możesz się poruszać, z ustawieniami każdego kroku przedstawionymi jako duże karty, wraz z informacją o wprowadzonych zmianach i przyciskiem **Undo** obok nich, a przyciski Back i Next są zawsze widoczne. Nic się nie zmienia, dopóki tego nie zmienisz; **Skip the start setup** pozostawia wszystko bez zmian, a Ustawienia → Start setup → **Run the start setup again** ponownie wyświetla ten proces. **Bring settings from another aGolden app** (domyślnie wyłączona, wyświetlana tylko wtedy, gdy inna aplikacja aGolden na tym komputerze zapisała swój wygląd) kopiuje motyw, język, pasek aGoldenHub oraz przełączniki okna z tej aplikacji; nic nie opuszcza komputera. **Ask before quitting** (Ustawienia, wyłączone) sprawia, że przycisk X i opcja Quit najpierw pytają o potwierdzenie.

Aby wyszukiwać, włącz co najmniej jedno źródło (**Ustawienia → Źródła**) oraz **Internet** (**Ustawienia → AI/Internet**): oba są domyślnie wyłączone.

## Co robi

- **Wyszukuj swoimi słowami** („surprised pikachu”, „me when the build finally passes”), dla GIF-ów, obrazków lub obu.
- **Źródła, które wybierasz:** **Tenor**, **web** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) oraz **Klipy** lub **GIPHY** z własnym darmowym kluczem. **Żadne nie jest włączone na początku**: wybierz je w *Ustawienia → Źródła*.
- **Mój folder (opcjonalnie, wyłączony):** folder z własnymi reakcyjnymi obrazkami i GIF-ami (Ustawienia → Źródła, trzy poziomy głęboko). Te, których nazwa pliku pasuje do Twoich słów, pojawiają się pod *Z mojego folderu*. Nic w nim nie jest zmieniane ani nigdzie wysyłane.
- **Bezpieczne wyszukiwanie:** treści dla dorosłych są ukryte, chyba że włączysz *Pokaż treści dla dorosłych* (wyłączone).
- **Internet (Ustawienia → AI/Internet, wyłączone na początku):** gdy jest wyłączone, nic w aplikacji nie wychodzi do internetu, poza sprawdzaniem aktualizacji (mają one własne przełączniki), więc do wyszukiwania trzeba je włączyć. Wyłączenie go najpierw pokazuje, co się zatrzymuje.
- **✦ Wyszukiwanie AI (opcjonalnie, AI startuje na Wyłączone):** w **Ustawienia → AI/Internet → Kto odpowiada ✨**, wybierz **Claude** (własny klucz), **OpenRouter** (własny klucz), **Inna usługa** (adres i klucz zgodne z OpenAI, które wpisujesz) lub **Na tym PC (Ollama)** (nic nie opuszcza Twojego komputera), a następnie włącz **✦ Wyszukiwanie AI**. AI zamienia to, co opisujesz, na odpowiednie wyszukiwania i nazwy memów, a następnie przegląda kandydatów i stawia prawdziwe dopasowania na pierwszym miejscu, z kilkoma słowami wyjaśnienia. Za płatną usługę płacisz tej usłudze, za każde wyszukiwanie. Można zaznaczyć kilka: wtedy każde wyszukiwanie pyta, która odpowiada. Odpowiedzi są przechowywane przez tydzień na tym urządzeniu, więc ponowne to samo wyszukiwanie nic nie kosztuje (*Zapomnij zachowane odpowiedzi AI* je czyści). Gdy AI jest na Wyłączone, nie pojawia się przycisk ✦ i nic nigdy nie jest wysyłane do AI.
- **Otwarcie jednego** pokazuje go obok wyników z jego przyciskami: ← → przechodzi do poprzedniego lub następnego, Enter kopiuje go do Discorda, a obrazek można przeciągnąć bezpośrednio do Discorda. **Więcej podobnych** wyszukuje na podstawie jego nazwy. **Szybkie nastroje** (Ustawienia → Wyszukaj, wyłączone) dodaje wyszukiwania jednym dotknięciem pod polem wyszukiwania (Tak, Nie, Śmiech, Szok…).
- **Następnie:** **Kopiuj do Discorda** umieszcza sam plik w schowku (Ctrl+V w Discordzie go wgra, nadal animowany; na Linuxie wymaga to `wl-clipboard` lub `xclip`, w przeciwnym razie skopiowany zostanie jego link i aplikacja o tym powie). **Zapisz** go, trzymaj w **Ulubionych** (✕ usuwa jeden) lub **Kopiuj link**.
- **Limit uploadu Discorda** (Ustawienia → Discord: 10, 50 lub 500 MB, 10 na początku): otwarty GIF informuje, czy mieści się w limicie, **Mieści się w Discordzie** pomija te, które są znane jako zbyt ciężkie, a **Zmniejsz dla Discorda** (wyłączone) kopiuje lżejszą wersję oferowaną przez stronę (Tenor, Klipy i GIPHY mają taką), lub link, gdy takiej nie ma. Aplikacja nie rekoduje GIF-ów.
- **Ulubione jako półki:** jedna na każdą kolekcję, którą utworzysz, z tagami i wyszukiwaniem przez nazwy, tagi i kolekcje. **Policz używane przeze mnie ulubione** (Ustawienia → Ulubione, wyłączone) dodaje półki Najczęściej używane i Ostatnio używane; liczy tylko na tym urządzeniu (*Zapomnij liczniki* je czyści).
- **Zapamiętaj moje wyszukiwania (opcjonalnie, wyłączone):** Twoje ostatnie wyszukiwania pod polem wyszukiwania, tylko na tym urządzeniu (✕ zapomina jedno, Wyczyść wszystko zapomina wszystkie). Wyłączone: nic nie jest przechowywane po wyszukiwaniu. Wyłączenie tego pyta, czy zapomnieć te, które są zachowane.
- **Odtwarzaj GIF-y w wynikach (opcjonalnie, wyłączone):** gdy wyłączone, wyniki to nadal statyczne obrazki, dopóki nie wskażesz jednego (mniej danych). GIF lub obrazek, którego nie można załadować, wyświetla *Nie udało się załadować*.
- **Aktualizacje:** *Sprawdzaj aktualizacje* (przycisk u góry) otwiera ekran z każdym krokiem; to, co dzieje się teraz, pozostaje u góry. *Sprawdzaj aktualizacje przy uruchomieniu aplikacji*, *Instaluj od razu, gdy naciśniesz Sprawdzaj aktualizacje* i *Zamknij ekran aktualizacji automatycznie* (Ustawienia → Aktualizacje) są opcjonalne (wyłączone). Pobieranie aktualizacji, które jest przerwane, nie jest programem lub nie mieści się na pełnym dysku, jest odrzucone i mówi dlaczego.
- **Kopia zapasowa (opcjonalnie, wyłączone):** ikona zapisu obok Ustawień. Kopia ustawień aplikacji (Twoje klucze tylko w kopii zablokowanej hasłem) trafia do miejsc, które wybierzesz: **folder** (działają też foldery OneDrive, Google Drive lub Dropbox), **klucz USB** (kopiowany, gdy jest podłączony) lub **WebDAV / Nextcloud** (tylko gdy Internet jest włączony), przy każdej zmianie, raz dziennie lub tylko gdy naciśniesz. **Zablokuj hasłem** szyfruje kopię (AES-256-GCM, klucz z Twojego hasła przez scrypt); **Porównaj** pokazuje, co zmieni kopia, a **Przywróć** ją przywraca. Kopie są przechowywane w `C:\Users\<you>\aGolden\aGoldenReaction\Backups` (Linux `~/aGolden/aGoldenReaction/Backups`) i w miejscach, które wybrałeś.
- **Dzienniki:** aplikacja przechowuje krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB, jeden starszy plik zachowywany; Reset czyści go). Nic nie jest wysyłane. **Eksportuj moje dzienniki** (Ustawienia → Dzienniki) zapisuje kopię z wcześniej usuniętymi danymi osobowymi (Twoja nazwa użytkownika, nazwa tego komputera, Twój folder domowy, adresy e-mail i internetowe, klucze) i pokazuje ją przed zapisaniem.
- **Twój wygląd:** ten sam wygląd co inne aplikacje aGolden: zakładki jako jeden rząd połączonych przycisków w górnym rzędzie, Ustawienia po prawej. W szerokim oknie Ustawienia to tablica: każda grupa to karta w 2 lub 3 kolumnach, jedno wyszukiwanie u góry (znajduje też dopasowania zbliżone), Aktualizacje i Strefa niebezpieczna na dole. **Gdzie jest aplikacja** pokazuje .exe (AppImage) z **Pokaż** i **Przenieś…** (Start z Windows i skróty go podążają). Motywy Jasny, Ciemny i AMOLED, rozmiar tekstu, ruch (na początku wyłączony), opcje zasobnika i *Start z Windows* (Linux: *Start, gdy się zaloguję*), wszystko wyłączone. Na Linuxie ikona zasobnika wymaga wsparcia AppIndicator (w GNOME, rozszerzenie).
- **Duży tekst i wąskie okna:** rozmiar tekstu to rzeczywisty zoom okna; górny rząd pozostaje jednym rzędem (własne elementy aplikacji skracają się najpierw, potem Sprawdzaj aktualizacje i Ustawienia stają się ikonami), a okna wyskakujące, komunikaty i Ustawienia pozostają wewnątrz okna.
- **Ekrany dotykowe:** przesuwaj w lewo lub w prawo, aby zmieniać zakładki.

**Wszystko zaczyna się w stanie wyłączonym.** Każde źródło i każdy przełącznik w Ustawieniach jest wyłączony przy pierwszym otwarciu, **Internet** startuje w stanie wyłączonym, a **Who answers ✨** startuje na **Off**, a aplikacja nie łączy się z internetem, dopóki nie włączysz Internetu i nie rozpoczniesz wyszukiwania, lub nie naciśniesz *Check for updates*. Motyw podąża za ustawieniem jasnego / ciemnego trybu urządzenia, dopóki nie wybierzesz jednego.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenReaction.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Uruchom go. Nie ma nic do instalowania.
3. Plik nie jest podpisany cyfrowo (to kosztuje co roku), więc Windows może wyświetlić komunikat *"Windows chroni Twój komputer"*: kliknij **Więcej informacji → Uruchom mimo to**. Aby mieć pewność, że plik został naprawdę skompilowany z tego kodu, zobacz [Sprawdzanie samodzielnie](#checking-it-yourself).

### Linux (64-bit)
> **Plik dla systemu Linux jest na razie wycofany.** Plik wersji 1.11 wycofano 22 grudnia 2026 r., ponieważ oznaczył go jeden z około 70 skanerów antywirusowych. Wygląda to na fałszywy alarm, ale plik pozostanie wycofany, dopóki przyczyna nie zostanie znaleziona i usunięta. Poniższe kroki znów zadziałają, gdy plik wróci. [Szczegóły](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11).

1. Pobierz **`aGoldenReaction.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Umożliw jego uruchomienie: kliknij prawym przyciskiem myszy → Właściwości → *Zezwól na wykonywanie pliku jako programu*, lub użyj polecenia `chmod +x aGoldenReaction.AppImage`.
3. Otwórz go. Nie wymaga instalacji ani uprawnień administratora. Jeśli się nie otworzy, uruchom go z terminala, aby sprawdzić przyczynę; niektóre systemy wymagają FUSE 2 dla plików AppImage (Ubuntu 24.04 lub nowszy: `sudo apt install libfuse2t64`).

Wersja na Androida nie jest jeszcze dostępna. Możesz ją zainstalować z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), gdy tylko pojawi się w jego ofercie.

Plik .exe i plik AppImage działają z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje swoje dane we własnym folderze (patrz [Gdzie przechowuje dane](#where-it-keeps-things)), a nie obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (jej ustawienia, Ulubione, zapisane odpowiedzi AI, Twoje klucze, jeśli je dodasz, zaszyfrowane, oraz `logs` z jej własnymi błędami; Twoje wyszukiwania tylko, jeśli to włączysz), `Files` (to, co zapisujesz, chyba że wybierzesz inny folder), `Backups` (tylko, jeśli włączysz Backup) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (weryfikowany pod kątem jego
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym PC ma własne.
- **Linux:** to samo, w `~/aGolden/aGoldenReaction`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przesuwa się sam.
- **Przechodzenie z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przesuwa się samo). Klucz Claude z wcześniejszej wersji nie jest przenoszony: dodaj go ponownie w Ustawienia → AI/Internet.
- **Klucze i hasła (Twoje klucze AI, Twoje klucze Klipy i GIPHY oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną Windows dla Twojego konta (DPAPI), na Linux w
  systemowym schowku kluczy (bez schowka kluczy: tylko podczas działania aplikacji, więc wpiszesz je ponownie za następnym razem).
  Jeden, który wcześniejsza wersja przechowywała w postaci jawnej, jest szyfrowany przy pierwszym odczycie.
- **AI startuje jako Wyłączone, a Internet startuje jako wyłączony.** Dopóki nie wybierzesz AI w Ustawienia → AI/Internet, nigdzie w aplikacji nie pojawia się przycisk ✦ i nic nie jest wysyłane do AI.

**Ustawienia → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Gdy go zmienisz, aplikacja zapyta, czy przenieść to, co już jest zapisane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje, a jeśli nie ma niczego jej własnego, nic nie jest pytane. Ustawienia → **Folder tej aplikacji** → **Otwórz** pokazuje folder, w którym przechowuje wszystko, a **Gdzie jest aplikacja** → **Pokaż** pokazuje sam plik .exe (AppImage). **Przenieś…** umieszcza plik .exe (AppImage) w folderze, który wybierzesz, po zapytaniu: Start z Windows i Twoje skróty do niego go podążą, aplikacja uruchomi się ponownie z tamtej lokalizacji, a stara kopia zostanie usunięta. Nic innego nie jest przenoszone.

## Czego dotyka na Twoim komputerze

### Windows
| | |
|---|---|
| **Reads** | Własne ustawienia. **Mój folder**, tylko jeśli wybierzesz: nazwy i rozmiary obrazów i GIF-ów w nim (trzy poziomy głębokości) oraz te, których nazwy pasują do Twoich słów, aby je wyświetlić. Nic w nim nie jest zmieniane. **Uruchomienie konfiguracji** szuka zapisanego wyglądu (`Settings\look.json`: motyw, język, pasek aGoldenHub, przełączniki okna) innych aplikacji aGolden w `C:\Users\<you>\aGolden`, aby zaoferować **Przenieś ustawienia z innej aplikacji aGolden**; nic innego z nich nie jest odczytywane. |
| **Notes from aGoldenHub** | Podczas działania aplikacji, około dwa razy na sekundę szuka dwóch małych plików notatek we własnym folderze `Ustawienia`: `quit.txt`, pozostawionego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz jej **Wymuś zamknięcie** (otwarta kopia zamyka się wtedy normalnie), oraz `raise.txt`, pozostawionego przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przychodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (ustawienia, Ulubione, Twoje klucze, jeśli je dodasz, zachowane odpowiedzi AI, jej dziennik błędów w `logs` oraz `look.json` z motywem, językiem, paskiem aGoldenHub i przełącznikami okna dla uruchomienia konfiguracji innej aplikacji aGolden; Twoje wyszukiwania tylko, jeśli to włączysz) oraz to, co zapisujesz w `C:\Users\<you>\aGolden\aGoldenReaction\Files` (lub folderze, który wybierzesz). Kopia zapasowa, tylko jeśli ją włączysz: jej kopie w `Backups` i w miejscach, które wybrałeś. Dla **Kopiuj do Discorda** i przeciągania jednego na zewnątrz: kopia tego jednego pliku w Twoim folderze tymczasowym (`%TEMP%\aGoldenReaction`), usuwana po dwóch dniach. Podczas instalacji wybranej aktualizacji: nowy `.exe` obok starego, podmieniony na miejscu. |
| **Changes to Windows** | Tylko jeśli włączysz *Uruchamiaj z Windows*: jeden wpis na liście uruchamiania użytkownika (Menedżer zadań → Aplikacje uruchamiane), usuwany, gdy to wyłączysz. Tylko jeśli naciśniesz **Przenieś…** (Gdzie jest aplikacja): Twoje skróty do .exe (Pulpit, Menu Start, pasek zadań) zostaną skierowane do nowego miejsca. |
| **Administrator rights** | Nigdy nie są wymagane. |

### Linux
| | |
|---|---|
| **Reads** | Własne ustawienia. **Mój folder**, tylko jeśli wybierzesz któryś (jak na Windows). **Uruchom konfigurację** szuka zapisanego wyglądu (`Settings/look.json`) innych aplikacji aGolden w `~/aGolden`, aby zaoferować **Przenieś ustawienia z innej aplikacji aGolden**; nic innego z nich nie jest odczytywane. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (ustawienia, Ulubione, Twoje klucze, jeśli je dodasz, zachowane odpowiedzi AI, jej dziennik błędów w `logs` oraz `look.json`; Twoje wyszukiwania tylko, jeśli to włączysz) oraz to, co zapiszesz w `~/aGolden/aGoldenReaction/Files` (lub w wybranym folderze). Kopia zapasowa, tylko jeśli ją włączysz: jej kopie w `Backups` oraz w wybranych przez Ciebie miejscach. Dla **Kopiuj do Discorda** i przeciągania jednego pliku: kopia tego jednego pliku w folderze tymczasowym (`/tmp/aGoldenReaction` na większości systemów), usuwana po dwóch dniach. Podczas instalacji wybranej aktualizacji: nowy `.AppImage` jest pobierany obok tego, którego używasz, i nadpisywany nad nim. |
| **Changes to your system** | Tylko jeśli włączysz *Uruchamiaj przy logowaniu*: jeden plik w `~/.config/autostart`, usuwany, gdy to wyłączysz (**Przenieś…** wskazuje nowe miejsce). |
| **Administrator rights** | Nigdy nie są wymagane. |

## Co wysyła do internetu

**Samo z siebie:** nic. Nic nie jest pobierane z internetu przy uruchomieniu (sprawdzanie pisowni jest wyłączone). Sprawdza aktualizacje tylko wtedy, gdy naciśniesz *Sprawdzaj aktualizacje*, lub za każdym razem przy uruchomieniu, jeśli włączysz *Sprawdzaj aktualizacje przy uruchomieniu aplikacji*. Nigdy nie instaluje sam: naciśniesz Aktualizuj, chyba że włączysz *Instaluj od razu, gdy naciśniesz Sprawdzaj aktualizacje* (wtedy sprawdzenie, które uruchomisz, instaluje to, co znajdzie).

**Internet** (Ustawienia → AI/Internet) jest początkowo wyłączony: gdy jest wyłączony, nic poniżej nie łączy się z internetem (poza sprawdzaniem aktualizacji, które mają własne przełączniki, oraz AI **Na tym komputerze (Ollama)**, które nigdy nie opuszcza Twojego komputera). Wszystko inne dzieje się tylko wtedy, gdy Internet jest włączony i używasz danej funkcji:

- **Wyszukiwanie** (tylko gdy je uruchomisz): **Twoje słowa** trafiają do źródeł, które włączyłeś: `tenor.com` (jego strona wyszukiwania), `www.bing.com` (Obrazy Bing), `www.reddit.com`, `api.klipy.com` (z Twoim kluczem Klipy), `api.giphy.com` (z Twoim kluczem GIPHY). GIF-y i obrazki, którymi odpowiadają, są pobierane z miejsca, w którym się znajdują. Te witryny widzą Twój adres IP, jak przy dowolnym wyszukiwaniu. Żądania do Reddit wskazują, że pochodzą od aGoldenReaction; pozostałe używają zwykłej nazwy przeglądarki.
- **✦ Wyszukiwanie AI** (tylko jeśli wybierzesz AI w Ustawieniach → AI/Internet, które początkowo jest Wyłączone, i włączysz ✦ Wyszukiwanie AI): Twoje słowa oraz małe nieruchome klatki z maksymalnie 40 kandydatów trafiają do wybranego AI, z Twoim kluczem. **Claude:** `api.anthropic.com`; **OpenRouter:** `openrouter.ai`; **Inna usługa:** adres, który wpisałeś; **Na tym komputerze (Ollama):** `127.0.0.1:11434`, co nigdy nie opuszcza Twojego komputera. Przy kilku zaznaczonych, każde wyszukiwanie pyta, które z nich odpowiada.
- **Kopiuj do Discorda / Zapisz / przeciągnięcie na zewnątrz:** pobiera ten jeden GIF lub obrazek z miejsca, w którym się znajduje (otwarty jest pobierany chwilę po otwarciu, aby można go było przeciągnąć). Gdy **Zmniejsz dla Discorda** jest włączone, plik przekraczający limit to lżejsza kopia z tej samej witryny.
- **WebDAV / Nextcloud**, tylko jeśli włączyłeś Kopię zapasową z miejscem WebDAV i Internet jest włączony: kopia zapasowa, na adres, który wpisałeś, z nazwą użytkownika i hasłem, które podałeś.
- **Sprawdzanie aktualizacji:** `github.com`: tam, gdzie adres „najnowszej wersji” tego repozytorium wskazuje (to jest najnowsza wersja), oraz zwykły link do pobrania pliku, gdy naciśniesz Aktualizuj. GitHub nie liczy żadnego z nich w ramach godzinowego limitu; jeśli kiedykolwiek powie „za dużo”, aplikacja powie Ci, kiedy spróbować ponownie.
- **Otwórz stronę:** otwiera ją w Twojej przeglądarce, tylko gdy na nią klikniesz.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który pozwala przechodzić między nimi. Oba to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego z nich.

To pełna lista adresów w kodzie. Nie ma konta, reklam, analityki ani serwera logów: dziennik błędów pozostaje na Twoim komputerze. Klucz AI, jeśli go dodasz, pozostaje na Twoim urządzeniu i jest wysyłany wyłącznie do odpowiedniej usługi (w przypadku płatnej usługi każda wyszukiwanie kosztuje niewielką kwotę z Twojego konta w tej usłudze).

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno aplikacji, w jej własnym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a wcześniej okno w aplikacji informuje o tym, co się stanie: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnę Sprawdź aktualizacje**: własny wiersz poleceń systemu Windows czeka na zamknięcie aplikacji, zastępuje starą wersję .exe nową, ponownie otwiera aplikację i zamyka się) oraz dla **Resetuj aplikację** / **Odinstaluj** w strefie **Strefa niebezpieczna** (zadanie kończy się po zamknięciu aplikacji).

**Wymuszone zamknięcie** (oferowane, gdy otwierasz drugi egzemplarz, podczas gdy jeden jest już otwarty): jeśli otwarty egzemplarz działa jako administrator, a Windows odmawia jego zamknięcia, pojawi się okno powiadomienia informujące o tym i najpierw poprosi o potwierdzenie. Dopiero po wybraniu **Tak** aplikacja uruchomi Windows PowerShell jeden raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetli własne pytanie) i zamknąć ten egzemplarz; nic innego nie zostanie uruchomione. Wybór **Nie** pozostawia wszystko bez zmian.

Wyłączenie **Internetu** lub ustawienie AI na **Wyłączony** najpierw wyświetla okno dialogowe z listą wszystkich funkcji, które zostaną w tej aplikacji zatrzymane. **Przenieś…** (Miejsce, w którym znajduje się aplikacja) najpierw pyta, pokazując, skąd i dokąd.

Pytanie **Wyjść …?** (wyświetlane, gdy opcja **Pytaj przed wyjściem** jest włączona) zawiera pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza opcję **Pytaj przed wyjściem**, a Ustawienia włączają ją ponownie. Żadne inne okno nie ma takiego pola; strefa niebezpieczna oraz wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Budowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja zawiera nazwę commita i link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord, który build utworzył każdy plik. Z użyciem [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 and VirusTotal:** każda wersja zawiera listę plików z ich sumami kontrolnymi SHA-256 oraz linki do skanów VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu, na który wysyłałaby dzienniki lub raporty.
- **Zbuduj to samodzielnie:** wykonaj fork repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Reset the app** i **Uninstall** nie można cofnąć: usuwają one Twoje Ulubione, klucze oraz zapamiętane wyszukiwania, wraz z ustawieniami i dziennikiem błędów. **Zapisane pliki pozostają**, chyba że zaznaczysz pole poniżej, tak jak kopie w Backup (`Backups` oraz wybrane przez Ciebie miejsca): usuń je samodzielnie, jeśli chcesz, aby zniknęły.

**Z aplikacji:** Ustawienia → **Danger zone** (ciemnoczerwona, zwinięta, aż ją rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zapyta jeszcze raz i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Reset the app** opróżnia folder `Settings` i otwiera go ponownie.
- **Uninstall** usuwa foldery `Settings` i `bin`, skróty oraz uruchamianie z systemem Windows (Linux: przy logowaniu), a następnie informuje,
  gdzie znajduje się plik .exe (jest on usuwany tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane pliki pozostają**, chyba że zaznaczysz **Also delete my saved files (N files, X MB)** (domyślnie niezaznaczone). Folder, który
  wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji jest usuwany tylko wtedy, gdy nie ma w nim niczego.

**Ręcznie:**

**Windows:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenReaction.exe` z miejsca, w którym go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenReaction`
(folder `Files` zawiera Twoje zapisane pliki: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Start with Windows*, najpierw go wyłącz.

**Linux:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenReaction.AppImage`, a następnie `~/aGolden/aGoldenReaction`. Jeśli włączyłeś *Start when I sign in*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym sejfie kluczy pozostaje tam, dopóki nie usuniesz
go za pomocą aplikacji sejfów kluczy pulpitu.

## Uwagi

- Windows 10 / 11 (64-bit) i Linux (64-bit). Brak wersji na Androida.
- Źródła mają własne warunki użytkowania; aplikacja otwiera ich standardowe strony wyszukiwania (lub ich API z Twoim własnym kluczem) w ten sam sposób, w jaki to robisz. Zmiana strony przez serwis może uniemożliwić korzystanie z danego źródła do czasu aktualizacji aplikacji.
- Klucze, które dodasz (Twoje klucze AI, Klipy, GIPHY), pozostają na Twoim urządzeniu i są wysyłane wyłącznie do ich własnych usług.
- Projekt hobbystyczny, dostarczany w stanie „jaki jest”, bez gwarancji.
- Znalazłeś błąd? [Otwórz zgłoszenie](../../issues/new/choose) (nie umieszczaj w nim danych osobowych). Problem bezpieczeństwa? Zobacz [SECURITY.md](.github/SECURITY.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każde wydanie zawiera również listę plików zmienionych od poprzedniego wydania, z linkiem do porównania wiersz po wierszu.

## Licencja

[MIT](LICENSE).

## O aplikacji

Znajdź szybko reakcyjne GIF-y i obrazki, zapisz ulubione i wklejaj je w Discordzie. Windows i Linux. Bez konta, bez śledzenia.
