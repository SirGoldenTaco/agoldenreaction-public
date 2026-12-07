<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenReaction

Szybko znajdź odpowiedni GIF lub obrazek reakcji, przechowuj swoje ulubione i wklej go na Discordzie. Działa na Windows i Linux.

Darmowy i otwartego oprogramowania. Pliki do pobrania są tworzone z kodu w tym repozytorium przez GitHub, możesz to sprawdzić sam (zobacz [Sprawdzenie tego samodzielnie](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (otwórz zgłoszenie).

Aplikacja otwiera się w języku urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** zmienia go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, każdy język zapisany własnym nazewnictwem. Każdy tekst znajduje się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="(L1)"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają własny interfejs aplikacji, utworzony z tego kodu (mała etykieta *Web* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Celowo nie ma zrzutu ekranu wyników wyszukiwania: pokazywałby zdjęcia innych osób.</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez wszystkie ustawienia, po jednym ekranie na raz. Nic się nie zmieni, chyba że sam to zmienisz; **Pomiń Start setup** pozostawi wszystko bez zmian, a Ustawienia → Start setup → **Uruchom Start setup ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje, że X i Zamknij najpierw poproszą o potwierdzenie.

## Co to robi

- **Szukaj własnymi słowami** ("zaskoczony Pikachu", "ja, kiedy budowanie w końcu się powiedzie"), dla GIF-ów, obrazków lub obu.
- **Źródła, które wybierasz:** **Tenor**, **sieć** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) oraz **Klipy** lub **GIPHY** z Twoim własnym darmowym kluczem. **Żadne nie jest włączone na początku**: wybierz je w *Ustawienia → Źródła*.
- **Bezpieczne wyszukiwanie:** treści dla dorosłych są wykluczane, chyba że włączysz *Pokaż treści dla dorosłych* (wyłączone).
- **Claude (opcjonalne, wyłączone):** z Twoim własnym kluczem API Claude, Claude przekształca Twój opis w odpowiednie wyszukiwania i nazwy memów, następnie przegląda kandydatów i umieszcza prawdziwe dopasowania na pierwszym miejscu. Płacisz Anthropic za to, za każde wyszukiwanie. Jego odpowiedzi są przechowywane przez tydzień na tym urządzeniu, więc ponowne wyszukiwanie nic nie kosztuje (*Zapomnij o zapisanych odpowiedziach Claude* je czyści).
- **Sztuczna inteligencja pozostaje niewidoczna, dopóki jej nie chcesz.** Ustawienia → **Pokaż funkcje AI** jest wyłączone na początku: dopóki go nie włączysz, nigdzie w aplikacji nie pojawiają się informacje o AI, każde ustawienie AI jest wyłączone i nic nie jest wysyłane do AI.
- **Następnie:** **Kopiuj do Discorda** umieszcza plik w schowku (Ctrl+V w Discordzie go wgrywa, nadal animowany; na Linuksie wymaga `wl-clipboard` lub `xclip`, w przeciwnym razie kopiowany jest link i aplikacja to informuje). **Zapisz** go, zachowaj w **Ulubionych** (✕ usuwa jeden) lub **Kopiuj link**.
- **Zapamiętaj moje wyszukiwania (opcjonalne, wyłączone):** Twoje ostatnie wyszukiwania pod polem wyszukiwania, tylko na tym urządzeniu (✕ zapomina jedno, Wyczyść wszystko zapomina wszystkie). Wyłączone: nic nie jest przechowywane po wyszukiwaniu. Wyłączenie pyta, czy zapomnieć o zapisanych.
- **Odtwarzaj GIF-y w wynikach (opcjonalne, wyłączone):** wyłączone, wyniki są statycznymi obrazkami, dopóki nie najedziesz na jeden (mniej danych). GIF lub obrazek, którego nie można załadować, wyświetla *Nie można załadować*.
- **Aktualizacje:** *Sprawdź aktualizacje* (przycisk na górze). *Sprawdzaj aktualizacje przy uruchomieniu aplikacji* i *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje* (Ustawienia → Aktualizacje) są opcjonalne (wyłączone).
- **Twój wygląd:** Jasny, ciemny i motyw AMOLED, rozmiar tekstu, opcje tacy systemowej i *Uruchom z Windowsem* (Linux: *Uruchom przy logowaniu*), wszystkie wyłączone. Na Linuksie ikona tacy systemowej wymaga obsługi AppIndicator (na GNOME, rozszerzenie).

**Wszystko jest wyłączone na początku.** Każde źródło i każdy przełącznik w Ustawieniach jest wyłączony za pierwszym uruchomieniem, a aplikacja nie łączy się z Internetem, dopóki nie rozpoczniesz wyszukiwania lub nie naciśniesz *Sprawdź aktualizacje*. Motyw podąża za ustawieniem jasnego/ciemnego Twojego urządzenia, dopóki nie wybierzesz innego.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenReaction.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Uruchom go. Nie wymaga instalacji.
3. Plik nie jest podpisany cyfrowo (to kosztuje pieniądze co roku), więc Windows może wyświetlić komunikat *"Windows chroni twój komputer"*: kliknij **Więcej informacji → Uruchom mimo wszystko**. Aby upewnić się, że plik został rzeczywiście zbudowany z tego kodu, zobacz [Sprawdź samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenReaction.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest).
2. Uczyń go wykonywalnym: prawy przycisk myszy → Właściwości → *Zezwól na uruchamianie pliku jako programu*, lub `chmod +x aGoldenReaction.AppImage`.
3. Otwórz go. Nie wymaga instalacji, brak uprawnień administratora. Jeśli się nie otwiera, uruchom go z terminala, aby zobaczyć przyczynę; niektóre systemy wymagają FUSE 2 dla AppImages (Ubuntu 24.04 lub nowsze: `sudo apt install libfuse2t64`).

Nie ma jeszcze wersji na Androida. Możesz go zainstalować z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), gdy tylko będzie tam dostępny.

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows, `C:\Users\<you>\aGolden\aGoldenReaction`:
  `Settings` (jej ustawienia, Ulubione, zachowane odpowiedzi Claude, Twoje klucze, jeśli je dodasz; Twoje wyszukiwania tylko jeśli włączysz tę opcję), `Files` (co zapisujesz, chyba że wybierzesz inny folder) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenReaction`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od niego nie zależy. Nigdy
  nie przesuwa się samodzielnie.
- **Przechodząc z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj raz z `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`);
  stary folder jest usuwany dopiero po sprawdzeniu kopiowania. Folder z plikami używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przesuwa się samodzielnie).
- **Klucze (Twoje klucze Claude, Klipy i GIPHY) są przechowywane w postaci zaszyfrowanej:** w systemie Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w systemie Linux w
  systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie następnym razem).
  Klucz z wcześniejszej wersji przechowywany w postaci jawnej jest szyfrowany za pierwszym razem, gdy jest odczytywany.

**Ustawienia → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Po zmianie aplikacja pyta, czy przenieść już zapisane dane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Pliki); wszystko inne w tym folderze pozostaje, a jeśli nie ma nic własnego, nic nie jest pytane. Ustawienia → **Folder aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co dotyka w Twoim komputerze PC

### Windows
| | |
|---|---|
| **Reads** | Nic z Twoich danych poza własnymi ustawieniami. |
| **Notes from aGoldenHub** | Podczas działania aplikacja sprawdza około dwa razy na sekundę w swoim folderze `Settings` obecność dwóch małych plików tekstowych: `quit.txt`, pozostawianego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Force close** (otwarta kopia wtedy zamyka się normalnie), oraz `raise.txt`, pozostawianego przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą przy starcie. Nic nie jest wysyłane online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (ustawienia, Ulubione, Twoje klucze, jeśli je dodasz, zachowane odpowiedzi Claude'a; Twoje wyszukiwania tylko jeśli włączysz tę opcję) oraz co zapisujesz w `C:\Users\<you>\aGolden\aGoldenReaction\Files` (lub w wybranym folderze). Podczas instalacji wybranej aktualizacji: nowy plik `.exe` obok starego, zamieniany w miejscu. |
| **Changes to Windows** | Tylko jeśli włączysz *Start with Windows*: jeden wpis na liście programów uruchamianych wraz z systemem (Menedżer zadań → Aplikacje startowe), usuwany po wyłączeniu tej opcji. |
| **Administrator rights** | Nigdy nie wymagane. |

### Linux
| | |
|---|---|
| **Reads** | Nic z Twoich danych poza własnymi ustawieniami. |
| **Writes** | `~/aGolden/aGoldenReaction/Settings` (ustawienia, Ulubione, Twoje klucze, jeśli je dodasz, zachowane odpowiedzi Claude'a; Twoje wyszukiwania tylko jeśli włączysz tę opcję) oraz wszystko, co zapisujesz w `~/aGolden/aGoldenReaction/Files` (lub w wybranym folderze). Podczas aktualizacji, którą wybierzesz: nowy plik `.AppImage` jest pobierany obok aktualnie uruchomionego i go nadpisuje. |
| **Changes to your system** | Tylko jeśli włączysz *Uruchamiaj przy logowaniu*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu. |
| **Administrator rights** | Nigdy nie wymagane. |

## Co wysyła przez internet

**Samo w sobie:** nic. Nic nie jest ładowane z internetu po uruchomieniu (wyłączona jest korekta pisowni). Sprawdza aktualizacje tylko po naciśnięciu *Sprawdź aktualizacje*, lub za każdym razem po uruchomieniu, jeśli włączysz *Sprawdź aktualizacje przy uruchomieniu aplikacji*. Nigdy nie instaluje się samodzielnie: naciskasz Aktualizuj, chyba że włączysz *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje* (wtedy sprawdzenie, które uruchomisz, zainstaluje to, co znajdzie).

Wszystko inne dzieje się tylko wtedy, gdy używasz funkcji:

- **Wyszukiwanie** (tylko po jego rozpoczęciu): **twoje słowa** trafiają do wybranych źródeł: `tenor.com` (jej strona wyszukiwania), `www.bing.com` (Bing Images), `www.reddit.com`, `api.klipy.com` (z twoim kluczem Klipy), `api.giphy.com` (z twoim kluczem GIPHY). GIF-y i obrazy, które otrzymasz w odpowiedzi, są ładowane z miejsca, w którym się znajdują. Te strony widzą twój adres IP, jak w przypadku każdego wyszukiwania. Zapytania do Reddit informują, że pochodzą od aGoldenReaction; pozostałe używają normalnej nazwy przeglądarki.
- **Claude (opcjonalne, wyłączone):** tylko jeśli włączysz i dodasz swój klucz: twoje słowa oraz małe statyczne klatki do 40 kandydatów trafiają do `api.anthropic.com`.
- **Kopiuj do Discord / Zapisz:** pobiera ten jeden GIF lub obraz z miejsca, w którym się znajduje.
- **Sprawdzanie aktualizacji:** `github.com`: gdzie wskazuje adres „najnowszego wydania” tego repozytorium (czyli najnowsza wersja) oraz bezpośredni link do pobrania pliku po naciśnięciu Aktualizuj. GitHub nie liczy żadnego z nich do swojego limitu godzinowego; jeśli kiedykolwiek wyświetli się „za dużo”, aplikacja poinformuje cię, kiedy spróbować ponownie.
- **Otwórz stronę:** otwiera ją w twojej przeglądarce, tylko po kliknięciu.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (wyłączony domyślnie) dodaje pasek, który przechodzi przez nie. Oba to zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego.

To kompletna lista adresów w kodzie. Nie ma konta, reklam, analiz ani serwera logów. Klucz API Claude, jeśli go dodasz, pozostaje na twoim urządzeniu i trafia tylko do `api.anthropic.com` (każde wyszukiwanie kosztuje trochę na twoim koncie w konsoli Claude).

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o jej własnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, co robi: podczas instalacji aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: własne okno poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (kończy zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją i prośbą o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pytają za każdym razem.

## Sprawdzanie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje rekord, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów.
- **Skompiluj samodzielnie:** rozwidl repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są operacjami nieodwracalnymi: usuwają Twoje Ulubione, klucze i zapamiętane wyszukiwania, wraz z ustawieniami. **Zapisane pliki pozostają** chyba że zaznaczysz pole poniżej.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje pytanie jeszcze raz i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Zresetuj aplikację** czyści jej folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa jej foldery `Settings` i `bin`, skróty oraz uruchamianie wraz z Windows (Linux: przy logowaniu), a następnie informuje
  o lokalizacji pliku .exe (zostanie usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane pliki pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder wybrany przez Ciebie zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nic w nim nie zostanie.

**Ręcznie:**

**Windows:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenReaction.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenReaction`
(jej folder `Files` zawiera zapisane dane: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchom z Windowsem*, wyłącz go najpierw.

**Linux:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenReaction.AppImage`, a następnie `~/aGolden/aGoldenReaction`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym keyringu pozostanie tam, dopóki nie usuniesz
go za pomocą aplikacji keyringu Twojego środowiska graficznego.

## Notes

- Windows 10 / 11 (64-bit) i Linux (64-bit). Brak wersji na Androida.
- Źródła mają własne warunki użytkowania; aplikacja otwiera ich normalne strony wyszukiwania (lub ich API z Twoim kluczem), tak jak Ty byś to zrobił. Strona, która zmienia swoje strony, może wyłączyć to źródło do czasu zaktualizowania aplikacji.
- Dodane klucze (Claude, Klipy, GIPHY) pozostają na Twoim urządzeniu i trafiają tylko do ich własnej usługi.
- Projekt hobbystyczny, dostarczany w obecnej postaci, bez gwarancji.
- Znalazłeś błąd? [Otwórz zgłoszenie](../../issues/new/choose) (nie podawaj w nim danych osobowych). Problem z bezpieczeństwem? Zobacz [SECURITY.md](.github/SECURITY.md).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każda wersja zawiera również listę zmienionych plików od poprzedniej, z linkiem do porównania linia po linii.

## Licence

[MIT](LICENSE).

## About

Znajduj reakcyjne GIF-y i obrazy szybko, przechowuj ulubione i wklejaj je do Discorda. Windows i Linux. Brak konta, brak śledzenia.
