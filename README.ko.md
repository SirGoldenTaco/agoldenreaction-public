<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> 이 페이지는 기계 번역되었으며 오류가 있을 수 있습니다. 영어 페이지가 기준입니다: [README.md](README.md)

# aGoldenReaction

Discord에서 빠르게 반응 GIF 또는 이미지를 찾고, 즐겨찾기를 저장하고 붙여넣으세요. Windows와 Linux용입니다.

무료 및 오픈 소스입니다. 다운로드는 이 저장소의 코드로 GitHub에서 빌드되며, 직접 확인할 수 있습니다 ([직접 확인하기](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15개 언어: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 및 繁體中文. English를 제외한 모든 언어는 로컬 AI 모델로 번역된 후 확인되었습니다. 몇몇 문장은 영어로 남아 있거나 약간 어색하게 읽힐 수 있습니다. 수정 사항은 언제든지 환영합니다 (이슈를 열어주세요).

앱은 장치에 해당 언어가 설정되어 있는 경우 해당 언어로 열리고, 그렇지 않은 경우 영어로 열립니다. **설정 → 언어**에서 언제든지 변경할 수 있습니다. 접을 수 있는 메뉴와 검색 상자가 있으며, 각 언어는 해당 언어 이름으로 표시됩니다. 모든 텍스트는 앱 자체에 포함되어 있습니다 (`web/lang/`): 온라인으로 번역되거나 다운로드되는 내용은 없습니다.

## 특별 감사

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 인간 두뇌, 테스트 및 아이디어 제공
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 인간 두뇌, 테스트 및 아이디어 제공
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 인간 두뇌, 테스트 및 아이디어 제공
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 인간 두뇌, 테스트 및 아이디어 제공

## 미리보기

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>찾기</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>설정 (모두 꺼짐)</b></td></tr>
</table>

<sub>스크린샷은 이 코드로 만들어진 앱 자체 인터페이스입니다 (이름 옆의 작은 *Web* 레이블은 스크린샷을 찍은 미리보기 모드입니다). 검색 결과의 스크린샷은 의도적으로 포함하지 않았습니다. 다른 사람의 사진이 표시될 수 있기 때문입니다.</sub>

## 첫 실행

처음 실행할 때(그리고 업데이트 후 한 번), 짧은 **시작 설정**이 설정을 하나씩 화면으로 안내합니다. 변경하지 않으면 아무것도 바뀌지 않습니다. **시작 설정을 건너뛰기**는 모든 설정을 그대로 두고, 설정 → 시작 설정 → **시작 설정을 다시 실행하기**를 통해 다시 표시할 수 있습니다. **종료 전 확인** (설정, 꺼짐)은 X 버튼 및 종료 시 먼저 확인 메시지를 표시합니다.

## 기능

- **원하는 대로 검색** ("놀란 피카츄", "빌드 성공했을 때 내 반응")으로 GIF, 그림 또는 둘 다 검색합니다.
- **선택하는 소스:** **Tenor**, **웹** (Bing Images), **Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) 및 **Klipy** 또는 **GIPHY** (자신의 무료 키 필요). **처음에는 모두 꺼져 있습니다**: *설정 → 소스*에서 선택하세요.
- **안전 검색:** *성인 콘텐츠 표시*를 켜지 않으면 성인 결과가 표시되지 않습니다 (기본적으로 꺼짐).
- **Claude (선택 사항, 꺼짐):** 자신의 Claude API 키를 사용하면 Claude가 설명하는 내용을 적절한 검색어 및 밈 이름으로 변환한 다음 후보를 살펴보고 실제 일치 항목을 먼저 표시합니다. 검색당 Anthropic에 비용을 지불합니다. 답변은 이 장치에 1주일 동안 저장되며, 동일한 검색을 다시 수행하면 비용이 발생하지 않습니다 (*Claude의 저장된 답변 삭제*를 통해 삭제 가능).
- **AI는 원할 때까지 보이지 않습니다.** *설정 → AI 기능 표시*를 켜면 앱 내 어디에도 AI 관련 내용이 표시되지 않고, 모든 AI 설정이 꺼지며, AI로 데이터가 전송되지 않습니다.
- **그런 다음:** **Discord에 복사**는 파일을 클립보드에 복사합니다 (Discord에서 Ctrl+V를 누르면 애니메이션 상태로 업로드됩니다. Linux에서는 `wl-clipboard` 또는 `xclip`이 필요하며, 그렇지 않으면 링크가 복사되고 앱에서 알립니다). **저장**하거나 **즐겨찾기**에 추가 (✕를 누르면 삭제됨)하거나 **링크 복사**할 수 있습니다.
- **검색 기록 저장 (선택 사항, 꺼짐):** 검색 상자 아래에 마지막 검색 기록을 이 장치에만 저장합니다 (✕를 누르면 삭제됨, 모두 삭제를 누르면 모두 삭제됨). 꺼짐: 검색 후에는 아무것도 저장되지 않습니다. 끄면 저장된 기록을 삭제할지 묻습니다.
- **결과에서 GIF 재생 (선택 사항, 꺼짐):** 꺼짐 상태에서는 결과를 보려면 마우스를 올려야 합니다 (데이터 사용량 감소). 로드할 수 없는 GIF 또는 그림에는 *로드할 수 없음*이 표시됩니다.
- **업데이트:** *업데이트 확인* (상단의 버튼). *앱 시작 시 업데이트 확인* 및 *업데이트 확인 버튼을 누르면 즉시 설치* (설정 → 업데이트)는 선택 사항입니다 (기본적으로 꺼짐).
- **모양:** 밝은 테마, 어두운 테마, AMOLED 테마, 텍스트 크기, 트레이 옵션 및 *Windows 시작 시 실행* (Linux: *로그인 시 실행*)은 모두 꺼져 있습니다. Linux에서는 트레이 아이콘에 AppIndicator 지원이 필요합니다 (GNOME에서는 확장 프로그램).

**모든 것이 꺼진 상태로 시작합니다.** 처음 앱을 열 때 설정의 모든 소스와 모든 스위치가 꺼져 있으며, 검색을 시작하거나 *업데이트 확인*을 누를 때까지 앱이 온라인에 연결되지 않습니다. 테마는 테마를 선택할 때까지 장치의 밝기/어두운 설정에 따릅니다.

## 다운로드 및 실행

### Windows 10 / 11 (64-bit)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest)에서 **`aGoldenReaction.exe`**를 다운로드합니다.
2. 실행합니다. 설치할 필요는 없습니다.
3. 파일이 코드 서명되지 않았기 때문에 (매년 비용이 발생합니다), Windows에서 *"Windows에서 PC를 보호했습니다"*라는 메시지가 표시될 수 있습니다. **자세히 → 그래도 실행**을 클릭하세요. 파일이 실제로 이 코드로 빌드되었는지 확인하려면 [직접 확인하기](#checking-it-yourself)를 참조하세요.

### Linux (64-bit)
1. [최신 릴리스](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest)에서 **`aGoldenReaction.AppImage`**를 다운로드합니다.
2. 실행 가능하게 만듭니다: 마우스 오른쪽 버튼 클릭 → 속성 → *파일을 프로그램으로 실행 허용* 또는 `chmod +x aGoldenReaction.AppImage`.
3. 엽니다. 설치할 필요가 없으며 관리자 권한이 필요하지 않습니다. 열리지 않으면 터미널에서 시작하여 이유를 확인합니다. 일부 시스템에서는 AppImage에 FUSE 2가 필요합니다 (Ubuntu 24.04 이상: `sudo apt install libfuse2t64`).

아직 Android 버전은 없습니다. 또는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)에 등록되면 설치할 수 있습니다.

.exe 및 AppImage는 파일을 넣은 모든 폴더에서 실행되며, 언제든지 이동할 수 있습니다. 앱이 저장하는 내용은
자신의 폴더 ( [저장 위치](#where-it-keeps-things) 참조)에 있으며, 그 옆에는 저장되지 않습니다.

## 어디에 저장하는가

- **Windows:** 앱이 저장하는 모든 것은 Windows 계정의 한 폴더인 `C:\Users\<you>\aGolden\aGoldenReaction`에 있습니다:
  `Settings` (설정, 즐겨찾기, Claude의 저장된 답변, 키를 추가한 경우 해당 키; 검색 기록을 켜는 경우에만 검색 기록), `Files` (저장하는 내용, 다른 폴더를 선택하지 않는 한) 및 앱에 보조 프로그램이 필요한 경우 `bin` (시작할 때마다 SHA-256으로 확인; 임시 폴더에서 실행되는 것은 없음). 계정만 열 수 있으므로 공유 PC의 각 계정은 자체 폴더를 갖습니다.
- **Linux:** 동일하게 `~/aGolden/aGoldenReaction`에 저장됩니다.
- **.exe (또는 AppImage)는 모든 폴더에 위치할 수 있으며** 언제든지 이동할 수 있습니다. 위치에 의존하는 것은 없습니다. 스스로 이동하지 않습니다.
- **이전 버전에서 업그레이드하는 경우:** 설정이 한 번 `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`)에서 이곳으로 이동됩니다. 이전 폴더는 복사가 확인된 후에만 제거됩니다. 이전 버전에서 사용하던 파일 폴더에 파일이 남아 있는 경우 계속 사용됩니다 (스스로 이동하지 않음).
- **키 (Claude, Klipy 및 GIPHY 키)는 암호화되어 저장됩니다:** Windows에서는 계정에 대한 Windows 자체 보호 (DPAPI)를 사용하고, Linux에서는 시스템 키링 (키링이 없는 경우: 앱이 실행되는 동안만, 따라서 다음에 다시 입력해야 함)을 사용합니다. 이전 버전에서 일반 텍스트로 저장된 키는 처음 읽을 때 암호화됩니다.

**설정 → 변경…**은 다른 폴더를 선택하고, **기본값 사용**은 되돌립니다. 변경할 때 앱은 이미 저장된 것을 이동할지 묻습니다. 사용자가 선택한 폴더에서 이동되는 것은 없으며 (자신의 파일 폴더에서만), 해당 폴더의 다른 내용은 그대로 유지되고, 자신의 내용이 없는 경우 묻지 않습니다. 설정 → **앱 폴더** → **열기**는 앱 자체의 위치를 보여줍니다.

## PC에서 변경되는 부분

### Windows
| | |
|---|---|
| **읽기** | 자체 설정 외부의 사용자의 어떤 것도 읽지 않습니다. |
| **aGoldenHub 참고 사항** | 앱이 실행되는 동안 자체 `Settings` 폴더에서 두 개의 작은 메모 파일(`quit.txt`, `raise.txt`)를 약 2초마다 확인합니다. `quit.txt`는 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)가 업데이트, 제거 또는 앱을 닫기 전에 남기거나, **강제 종료**를 선택했을 때 이 앱의 두 번째 복사본이 남기는 파일입니다(열린 복사본은 일반적인 방법으로 종료됨). `raise.txt`는 aGoldenHub에서 앱을 클릭할 때 이미 열려 있는 경우 남기는 파일입니다(앱이 전면으로 옴). 앱은 메모를 삭제하고 그 안의 내용을 읽지 않습니다. 시작 시 남은 메모도 삭제합니다. 어떤 정보도 온라인으로 전송되지 않습니다. |
| **쓰기** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings` (설정, 즐겨찾기, 추가한 키, Claude의 저장된 답변; 검색 기록은 해당 기능을 켜는 경우에만) 및 `C:\Users\<you>\aGolden\aGoldenReaction\Files` (또는 선택한 폴더)에 저장하는 내용. 업데이트를 선택하여 설치하는 경우: 새 `.exe` 파일이 기존 파일 옆에 생성되고 제자리에 바뀝니다. |
| **Windows 변경 사항** | *Windows 시작 시 함께 시작*을 켜는 경우에만 사용자 시작 목록에 항목 하나가 추가됩니다(작업 관리자 → 시작 앱), 끄면 제거됩니다. |
| **관리자 권한** | 요청하지 않습니다. |

### Linux
| | |
|---|---|
| **읽기** | 자체 설정 외부의 사용자의 어떤 것도 읽지 않습니다. |
| **쓰기** | `~/aGolden/aGoldenReaction/Settings` (설정, 즐겨찾기, 사용자가 추가하는 키, Claude의 저장된 답변; 검색 기록을 켜는 경우에만 검색 기록) 및 `~/aGolden/aGoldenReaction/Files` (또는 사용자가 선택한 폴더)에 저장하는 내용. 업데이트를 선택하는 동안: 새 `.AppImage` 파일이 실행 중인 파일 옆에 다운로드되고 덮어씁니다. |
| **시스템 변경 사항** | *로그인 시 시작*을 켜는 경우에만: `~/.config/autostart`의 하나의 파일이 생성되며, 끄면 제거됩니다. |
| **관리자 권한** | 요청하지 않습니다. |

## 인터넷으로 전송되는 정보

**기본적으로:** 아무것도 전송하지 않습니다. 앱을 열 때 인터넷에서 어떤 것도 로드되지 않습니다 (맞춤법 검사 기능은 꺼져 있습니다). *업데이트 확인*을 누르거나, *앱을 열 때 업데이트 확인*을 켜면 업데이트를 확인합니다. 스스로 설치하지 않습니다. *업데이트*를 누르면 설치가 진행되지만, *업데이트 확인 시 즉시 설치*를 켜면 (L1) 확인을 시작하고 찾은 내용을 설치합니다.

그 외 모든 작업은 기능을 사용할 때만 발생합니다.

- **검색** (검색을 시작할 때만): **입력하신 단어**가 활성화된 소스( `tenor.com` (검색 페이지), `www.bing.com` (빙 이미지), `www.reddit.com`, `api.klipy.com` (Klipy 키와 함께), `api.giphy.com` (GIPHY 키와 함께))로 전송됩니다. 답변으로 제공되는 GIF 및 이미지는 해당 위치에서 로드됩니다. 이러한 사이트는 모든 검색과 마찬가지로 귀하의 IP 주소를 확인합니다. Reddit 요청은 aGoldenReaction에서 온 것이라고 표시하고, 다른 사이트는 일반 브라우저 이름을 사용합니다.
- **Claude (선택 사항, 꺼짐):** 켜고 키를 추가한 경우에만, 입력하신 단어와 최대 40개의 후보 프레임 이미지가 `api.anthropic.com`으로 전송됩니다.
- **Discord / 저장 복사:** 해당 GIF 또는 이미지를 해당 위치에서 다운로드합니다.
- **업데이트 확인:** `github.com`: 이 리포지토리의 "최신 릴리스" 주소가 가리키는 곳 (최신 버전)이며, *업데이트*를 누르면 파일의 일반 다운로드 링크로 연결됩니다. GitHub는 이 두 가지 요청을 시간 제한에 포함시키지 않습니다. 만약 "너무 많음" 메시지가 표시되면 앱에서 다시 시도할 시간을 알려줍니다.
- **페이지 열기:** 클릭할 때만 브라우저에서 열립니다.

- **aGoldenHub 카드 및 막대** (설정 → aGoldenHub): 카드는 다른 공개 aGolden 앱 중 하나를 표시하며, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)로 연결됩니다. **앱 하단에 aGoldenHub 막대 표시** (기본적으로 꺼짐)는 해당 앱들을 탐색할 수 있는 막대를 추가합니다. 둘 다 일반 링크이며, 클릭할 때까지 아무것도 로드되거나 전송되지 않습니다.

이것이 코드에 포함된 주소의 전체 목록입니다. 계정, 광고, 분석 또는 로그 서버는 없습니다. Claude API 키를 추가한 경우, 장치에 남아 `api.anthropic.com`으로만 전송됩니다 (각 검색은 귀하의 Claude Console 계정에 약간의 비용이 발생합니다).

## 팝업 및 명령 창

모든 질문과 메시지는 앱 자체의 팝업으로, 고유한 모양을 갖습니다. 명령 창은 두 가지 경우에만 표시되며, 앱 내 팝업이 먼저 해당 작업을 설명합니다. 업데이트 설치 시 (**v…으로 업데이트**, **강제 업데이트** 또는 **업데이트 확인 시 즉시 설치**: Windows의 명령 프롬프트는 앱이 닫힐 때까지 기다린 후 이전 .exe 파일을 새 버전으로 대체하고 앱을 다시 열고 자체적으로 닫습니다.) 그리고 위험 구역의 **앱 초기화** / **제거** (앱이 닫힌 후 작업을 완료합니다.) 시에 해당됩니다.

**강제 종료** (이미 실행 중인 앱을 두 번째로 열 때 제공): 실행 중인 앱이 관리자 권한으로 실행되고 Windows에서 종료를 거부하는 경우 팝업이 이를 알리고 먼저 확인합니다. **예**를 클릭하면 앱이 한 번 Windows PowerShell을 창 없이 시작하여 Windows에 관리자 권한을 요청하고 (Windows는 자체 질문을 표시합니다) 해당 복사본을 닫습니다. 다른 작업은 수행되지 않습니다. **아니요**를 선택하면 모든 것이 그대로 유지됩니다.

**종료하시겠습니까?** 질문 (**종료 전 확인**이 켜져 있을 때 표시)에는 **다시 묻지 않기** 확인란이 있습니다. 이 확인란을 선택하고 **종료**를 누르면 **종료 전 확인**이 꺼지고 설정에서 다시 켤 수 있습니다. 다른 팝업에는 이러한 확인란이 없으며, 위험 구역 및 파일 이동 또는 삭제 작업은 매번 확인합니다.

## 직접 확인하기

- **코드:** 앱이 실행되는 모든 것은 이 저장소에 있습니다 (`desktop/` 및 `web/`).
- **GitHub에서 빌드:** 모든 릴리스는 이 코드([`.github/workflows/build.yml`](.github/workflows/build.yml))에서 GitHub Actions에 의해 생성되며, GitHub 자체 서버(Windows 및 Linux)에서 이루어집니다. 수동으로 업로드되는 것은 없습니다. 각 릴리스는 커밋을 명시하고 정확한 빌드에 대한 링크를 제공합니다.
- **서명된 증명:** GitHub는 각 파일을 생성한 빌드를 기록합니다. [GitHub CLI](https://cli.github.com)를 사용하면:

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 및 VirusTotal:** 각 릴리스에는 모든 파일의 SHA-256이 나열되어 있으며, VirusTotal 검사 링크(약 70개의 백신 엔진)가 제공됩니다.
- **로그 서버 없음:** 이 앱은 로그나 보고서를 보낼 주소가 없습니다.
- **직접 빌드:** 저장소를 포크하고 *앱 빌드* 워크플로우를 실행하거나, PC에서 (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 제거하기

> ⚠️ **앱 초기화** 및 **제거**는 되돌릴 수 없습니다. 즐겨찾기, 키, 기억된 검색어, 설정이 모두 삭제됩니다. **저장한 파일은** 아래 확인란을 선택하지 않는 한 유지됩니다.

**앱 내:** 설정 → **위험 구역** (진한 빨간색, 열기 전까지 접혀 있음). 버튼을 3번 누르면 앱에서 한 번 더 확인하고 삭제되는 항목과 유지되는 항목을 정확히 보여줍니다. "예"라고 응답해야만 실행됩니다.

- **앱 초기화**는 `Settings` 폴더를 비우고 다시 엽니다.
- **제거**는 `Settings` 및 `bin`, 바로 가기, Windows 시작 항목 (Linux: 로그인 시)을 제거한 다음 .exe 파일의 위치를 알려줍니다 (앱 폴더 내에 있는 경우에만 삭제되고, 그렇지 않은 경우 직접 삭제해야 합니다). **저장한 파일은** **저장된 파일도 삭제 (N개 파일, X MB)** (기본적으로 선택 해제됨) 확인란을 선택하지 않는 한 유지됩니다. 사용자가 직접 선택한 폴더는 항상 유지됩니다. 앱 폴더는 내용이 아무것도 남지 않은 경우에만 삭제됩니다.

**수동으로:**

**Windows:** 닫고 (트레이에서도) `aGoldenReaction.exe`를 어디에 두었든 삭제한 다음 `C:\Users\<you>\aGolden\aGoldenReaction` (저장한 파일은 `Files` 폴더에 있습니다. 유지하려면 보관하세요)을 삭제합니다. *Windows 시작 시 실행*을 켜둔 경우 먼저 끄세요.

**Linux:** 닫고 (트레이에서도) `aGoldenReaction.AppImage`를 삭제한 다음 `~/aGolden/aGoldenReaction`을 삭제합니다. *로그인 시 시작*을 켜둔 경우 먼저 끄세요 (또는 `~/.config/autostart`의 파일을 삭제하세요). 시스템 키링에 저장된 키는 데스크톱 키링 앱을 사용하여 제거할 때까지 유지됩니다.

## 참고 사항

- Windows 10 / 11 (64비트) 및 Linux (64비트). 아직 Android 버전은 없습니다.
- 소스에는 자체 이용 약관이 있습니다. 앱은 일반 검색 페이지 (또는 자체 키를 사용한 API)를 열고 사용자가 직접 사용하는 것과 동일한 방식으로 작동합니다. 페이지를 변경하는 사이트는 앱이 업데이트될 때까지 해당 소스를 중단할 수 있습니다.
- 추가하는 키 (Claude, Klipy, GIPHY)는 장치에 남아 해당 서비스로만 전송됩니다.
- 취미 프로젝트이며 보증 없이 제공됩니다.
- 버그를 발견하셨나요? [새 이슈 열기](../../issues/new/choose) (개인 정보는 제외해주세요). 보안 문제가 있나요? [SECURITY.md](.github/SECURITY.md)를 참조하세요.

## 변경 사항

[CHANGELOG.md](CHANGELOG.md)를 참조하세요. 각 릴리스에는 이전 릴리스 이후 변경된 파일 목록과 줄별 비교 링크가 포함되어 있습니다.

## 라이선스

[MIT](LICENSE).

## 정보

빠르게 반응 GIF 및 이미지를 찾고, 즐겨찾기를 저장하고 Discord에 붙여넣으세요. Windows 및 Linux. 계정 없이, 추적 없이.
