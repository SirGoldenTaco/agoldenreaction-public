<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

快速找到合適的反應 GIF 或圖片，收藏您的最愛，並貼上到 Discord。適用於 Windows 和 Linux。

免費且開源。下載版本由 GitHub 根據此儲存庫中的程式碼建置，您可以自行驗證（請參閱 [自行驗證](#checking-it-yourself)）。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、簡體中文 和 繁體中文。除 English 外，其餘語言均由本地 AI 模型翻譯並經過檢查：少數行可能仍為 English 或讀起來略顯生硬。歡迎提出修正建議（開啟一個 issue）。

應用程式會以裝置的語言開啟（若該語言受支援），否則則以英文開啟。**設定 → 語言** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆位於應用程式內部（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人類大腦，測試與點子
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人類大腦，測試與點子
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人類大腦，測試與點子
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人類大腦，測試與點子

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="尋找"></a><br><b>尋找</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="設定 （全部關閉）"></a><br><b>設定 （全部關閉）</b></td></tr>
</table>

<sub>這些截圖是應用程式本身由這段程式碼生成的介面（名稱旁邊的小 *Web* 標籤是拍攝這些截圖時所使用的預覽模式）。刻意沒有搜尋結果的截圖：因為那會顯示其他人的圖片。</sub>

## 首次啟動

第一次開啟時（以及更新後一次），簡短的 **Start setup** 會引導您完成設定：一條可跳轉的步驟路徑，每個步驟的設定以大型卡片呈現，並顯示您所做的變更，旁邊附有 **Undo**，且 Back 和 Next 始終可見。除非您進行變更，否則不會有任何改變；**Skip the start setup** 會保持所有設定不變，而 Settings → Start setup → **Run the start setup again** 會再次顯示它。**Bring settings from another aGolden app**（預設關閉，僅當此電腦上的另一個 aGolden app 已儲存其外觀時才顯示）會複製該 app 的主題、語言、aGoldenHub 列和 Window 開關；沒有任何資料離開電腦。**Ask before quitting**（Settings，預設關閉）會讓 X 和 Quit 先詢問。

要搜尋，請開啟至少一個來源（**Settings → Sources**）和 **Internet**（**Settings → AI/Internet**）：兩者預設皆為關閉。

## 功能

- **用自己的話搜尋**（例如「驚訝的皮卡丘」、「當程式終於編譯成功時的我」），搜尋 GIF、圖片或兩者皆有。
- **由你選擇的來源：** **Tenor**、**網路**（Bing 圖片）、**Reddit**（r/reactiongifs、r/reactionpics、r/HighQualityGifs），以及使用您自己的免費金鑰的 **Klipy** 或 **GIPHY**。**預設皆為關閉**：請在 *設定 → 來源* 中選擇。
- **我的資料夾（選填，預設關閉）：** 存放您自己的反應圖片和 GIF 的資料夾（設定 → 來源，最多三層深度）。檔案名稱符合您搜尋詞彙的項目會顯示在 *來自我的資料夾* 下方。其中的內容不會被修改或傳送至任何地方。
- **安全搜尋：** 除非您開啟 *顯示成人內容*（預設關閉），否則不會顯示成人內容。
- **網路（設定 → AI/網路，預設關閉）：** 關閉時，應用程式內除更新檢查外（更新檢查有獨立的開關），不會有任何內容連線至網路，因此搜尋需要開啟此選項。先關閉此選項可顯示哪些功能會停止運作。
- **✦ AI 搜尋（選填，AI 預設為關閉）：** 在 **設定 → AI/網路 → 誰來回答 ✨** 中，選擇 **Claude**（使用您自己的金鑰）、**OpenRouter**（使用您自己的金鑰）、**其他服務**（輸入 OpenAI 相容的位址和金鑰）或 **本機電腦 (Ollama)**（資料不會離開您的電腦），然後開啟 **✦ AI 搜尋**。AI 會將您的描述轉換為正確的搜尋詞和迷因名稱，然後檢視候選項目並優先排列真正符合的結果，並附上簡短說明原因。若使用付費服務，需按每次搜尋向該服務付費。可勾選多個選項：如此每次搜尋時會詢問由哪一個回答。其回答會在本裝置上保留一週，因此再次進行相同搜尋不會產生費用（*忘記 AI 保留的回答* 可清除它們）。當 AI 為關閉狀態時，不會顯示 ✦ 按鈕，且不會有任何資料傳送至 AI。
- **開啟單一項目** 會在結果旁顯示該項目及其按鈕：← → 移至上一個或下一個，Enter 複製給 Discord，您也可以直接將圖片拖曳至 Discord。**更多類似項目** 會根據其名稱進行搜尋。**快速情緒**（設定 → 搜尋，預設關閉）會在搜尋框下方新增一鍵搜尋（是、否、笑、震驚…）。
- **接著：** **複製給 Discord** 會將檔案本身複製到剪貼簿（在 Discord 中按 Ctrl+V 即可上傳，且仍為動畫；在 Linux 上需要 `wl-clipboard` 或 `xclip`，否則會複製其連結，且應用程式會如此提示）。**儲存** 它，保留在 **收藏** 中（✕ 可移除單一項目），或 **複製連結**。
- **Discord 的上傳限制**（設定 → Discord：10、50 或 500 MB，預設為 10）：開啟的 GIF 會顯示是否符合限制，**符合 Discord** 會排除已知過大的項目，而 **為 Discord 縮小**（預設關閉）會複製網站提供的較輕量版本（Tenor、Klipy 和 GIPHY 皆有提供），若無則複製連結。應用程式不會重新編碼 GIF。
- **收藏作為層架：** 每個您建立的收藏集對應一個層架，並支援標籤以及跨名稱、標籤和收藏集的搜尋。**計算我使用的收藏**（設定 → 收藏，預設關閉）會新增「最常用」和「最近使用」層架；它僅在本裝置上計算（*忘記計數* 可清除它們）。
- **記住我的搜尋（選填，預設關閉）：** 您最近的搜尋會顯示在搜尋框下方，僅存於本裝置（✕ 可忘記單一項目，全部清除可忘記所有項目）。關閉時：搜尋後不會保留任何內容。關閉此選項時會詢問是否要忘記已保留的項目。
- **在結果中播放 GIF（選填，預設關閉）：** 關閉時，結果在指向某項目前仍為靜態圖片（減少資料量）。無法載入的 GIF 或圖片會顯示 *無法載入*。
- **更新：** *檢查更新*（頂部的按鈕）會開啟一個顯示每個步驟的畫面；目前執行的步驟會保持在頂部。*應用程式開啟時檢查更新*、*按下檢查更新時立即安裝* 和 *自動關閉更新畫面*（設定 → 更新）為選填項目（預設關閉）。若更新下載中斷、不是程式檔案，或磁碟空間不足，則會被拒絕並說明原因。
- **備份（選填，預設關閉）：** 設定旁的儲存圖示。應用程式設定的副本（您的金鑰僅存在於以密碼鎖定的副本中）會傳送至您選擇的位置：**資料夾**（OneDrive、Google Drive 或 Dropbox 資料夾也可使用）、**USB 隨身碟**（插入時複製）或 **WebDAV / Nextcloud**（僅在網路開啟時），每次變更、每天一次或僅在您按下時執行。**以密碼鎖定** 會加密副本（AES-256-GCM，金鑰由您的密碼透過 scrypt 產生）；**比較** 會顯示副本將變更的內容，而 **還原** 會恢復它。副本會保存在 `C:\Users\<you>\aGolden\aGoldenReaction\Backups`（Linux 為 `~/aGolden/aGoldenReaction/Backups`）以及您選擇的位置。
- **記錄：** 應用程式僅在本電腦上保留一份簡短的自身錯誤清單（`Settings\logs\errors.txt`，最多 512 KB，保留一份較舊的檔案；重設會清空它）。不會傳送任何資料。**匯出我的記錄**（設定 → 記錄）會先移除個人詳細資訊（您的使用者名稱、此電腦的名稱、您的主資料夾、電子郵件和網路位址、金鑰）後儲存副本，並在您儲存前顯示它。
- **您的外觀：** 與其他 aGolden 應用程式相同的外觀：頂部列為一排相連的按鈕作為分頁，設定在右側。在寬視窗中，設定為面板：每個群組為 2 或 3 欄的卡片，頂部有一個搜尋框（也可找到近似匹配），底部橫跨更新和危險區。**應用程式位置** 會顯示 .exe（AppImage），並提供 **顯示** 和 **移動…**（隨 Windows 啟動，捷徑會跟著移動）。淺色、深色和 AMOLED 主題、文字大小、動態效果（預設關閉）、系統匣選項和 *隨 Windows 啟動*（Linux：*登入時啟動*），皆預設關閉。在 Linux 上，系統匣圖示需要 AppIndicator 支援（在 GNOME 上為擴充功能）。
- **大文字和窄視窗：** 文字大小是視窗的實際縮放比例；頂部列保持為一行（應用程式自身的項目會先縮短，然後檢查更新和設定變為圖示），且彈出視窗、訊息和設定會保持在視窗內。
- **觸控螢幕：** 向左或向右滑動以切換分頁。

**一切皆為關閉狀態。** 首次開啟時，設定中的所有來源與所有開關均為關閉，**Internet** 預設為關閉，**Who answers ✨** 預設為 **Off**，且在您開啟 Internet 並開始搜尋，或按下 *Check for updates* 之前，應用程式不會連線至網路。主題會遵循裝置的淺色／深色設定，直到您手動選擇為止。

## 下載並執行

### Windows 10 / 11 (64-bit)
1. 從 [latest release](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) 下載 **`aGoldenReaction.exe`**。
2. 執行它。無需安裝。
3. 該檔案未簽署數位簽章（這每年都需要費用），因此 Windows 可能會顯示 *"Windows protected your PC"*：請點擊 **More info → Run anyway**。若要確認該檔案確實是由此程式碼建置而成，請參閱 [Checking it yourself](#checking-it-yourself)。

### Linux (64-bit)
> **Linux 檔案暫時下架。** 版本 1.11 的檔案已於 2026 年 12 月 22 日下架，因為約 70 個病毒掃描程式中有 1 個將其標記。這看起來是誤報，但在找到並修正原因之前不會重新上架。檔案恢復後，以下步驟即可再次使用。[詳細資訊](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11)。

1. 從 [最新發布版本](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) 下載 **`aGoldenReaction.AppImage`**。
2. 使其可執行：右鍵 → 屬性 → *允許將檔案執行為程式*，或使用 `chmod +x aGoldenReaction.AppImage`。
3. 開啟它。無需安裝，也不需要管理員權限。如果無法開啟，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能運行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

目前還沒有 Android 版本。或者等 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 上架後再從那裡安裝。

.exe 和 AppImage 可以放在任何資料夾中運行，並隨時移動：應用程式保留的資料位於
其專屬資料夾中（請參閱 [資料存放位置](#where-it-keeps-things)），絕不會存放在其旁邊。

## 資料存放位置

- **Windows:** 應用程式儲存的所有內容都位於您 Windows 帳戶中的單一資料夾：`C:\Users\<you>\aGolden\aGoldenReaction`：
  `Settings`（其設定、收藏、AI 儲存的回答、您新增的金鑰（如有，已加密），以及包含其自身錯誤的 `logs`；僅當您開啟該功能時才包含您的搜尋記錄）、`Files`（您儲存的內容，除非您選擇其他資料夾）、`Backups`（僅當您開啟備份時），以及如果應用程式需要輔助程式，則為 `bin`（每次啟動前都會針對其 SHA-256 進行檢查；不會從暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此共用電腦上的每個帳戶都有各自的資料夾。
- **Linux:** 相同，位於 `~/aGolden/aGoldenReaction`。
- **.exe（或 AppImage）可以放在任何資料夾**，您可以隨時移動它：沒有任何內容依賴其位置。它不會自行移動。
- **從較早版本升級：** 其設定會從 `%APPDATA%\aGoldenReaction`（Linux 為 `~/.config/aGoldenReaction`）一次性移動至此；只有在複製檢查完成後，才會刪除舊資料夾。如果較早版本使用的檔案資料夾仍包含檔案，則會繼續使用該資料夾（沒有內容會自行移動）。較早版本的 Claude 金鑰不會帶入：請在 Settings → AI/Internet 中重新新增。
- **金鑰和密碼（您的 AI 金鑰、您的 Klipy 和 GIPHY 金鑰，以及 WebDAV 和備份密碼）會以加密方式儲存：** 在 Windows 上使用 Windows 針對您帳戶的自身保護（DPAPI），在 Linux 上使用系統金鑰環（若無金鑰環：僅在應用程式執行期間，因此下次您需要重新輸入）。較早版本以純文字儲存的任何金鑰，會在首次讀取時被加密。
- **AI 預設為關閉，Internet 預設為關閉。** 直到您在 Settings → AI/Internet 中選擇一個 AI 之前，應用程式中任何地方都不會顯示 ✦ 按鈕，也不會向 AI 發送任何內容。

**Settings → Change…** 選擇另一個資料夾；**Use the default** 返回預設。當您更改時，應用程式會詢問是否移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自身的 Files 資料夾移動）；該資料夾中的其他內容會保留，如果沒有其自身的內容，則不會詢問。Settings → **This app's folder** → **Open** 顯示儲存所有內容的資料夾，而 **Where the app is** → **Show** 顯示 .exe（AppImage）本身。**Move…** 在詢問後，將 .exe（AppImage）放入您選擇的資料夾：Start with Windows 和指向它的捷徑會跟隨它，應用程式會從那裡重新啟動，並刪除舊副本。其他內容不會移動。

## 它在你的電腦上會動什麼

### Windows
| | |
|---|---|
| **Reads** | 其自身的設定。若選取了 **My folder**，則僅讀取該資料夾內圖片和 GIF 的名稱與大小（深入三層），以及名稱符合您指定字詞的項目，以便顯示。不會修改其中任何內容。**start setup** 會搜尋 `C:\Users\<you>\aGolden` 中其他 aGolden 應用程式的已儲存外觀設定（`Settings\look.json`：主題、語言、aGoldenHub 列、視窗開關），以提供 **Bring settings from another aGolden app** 選項；不會讀取它們的其他任何內容。 |
| **Notes from aGoldenHub** | 應用程式執行期間，它會大約每秒檢查兩次自身 `Settings` 資料夾中的兩個小型備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式前留下，或由您選擇此應用程式的 **Force close** 時，由第二份此應用程式副本留下（已開啟的副本隨後會以正常方式結束）；以及 `raise.txt`，由 aGoldenHub 在您於其中點擊已開啟的應用程式時留下（該應用程式會切換至前景）。應用程式會刪除備註且不從中讀取任何內容；啟動時也會刪除殘留的備註。不會有任何資料上傳至網路。 |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings`（設定、收藏、您若添加的密鑰、AI 保留的回答、位於 `logs` 中的錯誤日誌，以及 `look.json`，包含供其他 aGolden 應用程式啟動設定使用的主題、語言、aGoldenHub 列和視窗開關；僅當您開啟該功能時才包含您的搜尋記錄）以及您儲存在 `C:\Users\<you>\aGolden\aGoldenReaction\Files`（或您選擇的資料夾）中的內容。備份，僅當您開啟該功能時：其副本位於 `Backups` 以及您選擇的位置。針對 **複製給 Discord** 和拖曳移出：該單一檔案的副本位於您的暫存資料夾（`%TEMP%\aGoldenReaction`），兩天後移除。在您選擇的更新安裝期間：新的 `.exe` 會放在舊版旁邊，並就地替換。 |
| **Changes to Windows** | 僅當您開啟 *Start with Windows* 時：在您的使用者啟動清單中新增一個項目（工作管理員 → 啟動應用程式），關閉時會移除。僅當您按下 **Move…**（應用程式位置）時：您指向 .exe 的捷徑（桌面、開始選單、工作列）會指向新位置。 |
| **Administrator rights** | 永不要求。 |

### Linux
| | |
|---|---|
| **Reads** | 其自身的設定。若您在 Windows 上選擇了資料夾，則僅限 **My folder**。 **start setup** 會在 `~/aGolden` 中尋找其他 aGolden 應用程式的已儲存外觀（`Settings/look.json`），以提供 **Bring settings from another aGolden app** 選項；不會讀取它們的其他任何內容。 |
| **Writes** | `~/aGolden/aGoldenReaction/Settings`（設定、Favorites、您新增的金鑰、AI 保留的回答、`logs` 中的錯誤記錄，以及 `look.json`；僅當您開啟該功能時才包含您的搜尋記錄）以及您在 `~/aGolden/aGoldenReaction/Files`（或您選擇的資料夾）中儲存的內容。備份，僅當您開啟該功能時：其副本位於 `Backups` 以及您選擇的位置。對於 **複製給 Discord** 和拖曳移出：該單一檔案的副本位於暫存資料夾（大多數系統上為 `/tmp/aGoldenReaction`），兩天後移除。當您選擇的更新正在安裝時：新的 `.AppImage` 會下載到您正在執行的檔案旁邊並覆蓋重命名。 |
| **Changes to your system** | 僅當您開啟 *Start when I sign in* 時：`~/.config/autostart` 中的一個檔案，關閉時移除（**Move…** 會將其指向新位置）。 |
| **Administrator rights** | 從不要求。 |

## 它透過網路傳送什麼

**本身：** 什麼都沒有。開啟時不會從網路載入任何內容（拼字檢查已關閉）。它只在你按下 *Check for updates* 時檢查更新，或者如果你開啟 *應用程式開啟時檢查更新*，則每次開啟時都會檢查。它從不自動安裝：你需要按下 Update，除非你開啟 *Install right away when I press Check for updates*（這樣你啟動的檢查就會安裝它找到的內容）。

**Internet**（設定 → AI/Internet）預設為關閉：關閉時，以下內容都不會連線（只有更新檢查，它們有自己的開關，以及 AI **On this PC (Ollama)**，它從不離開你的電腦）。其他一切僅在 Internet 開啟且你使用該功能時發生：

- **搜尋**（僅在你啟動時）：**你的文字** 會傳送到你開啟的來源：`tenor.com`（其搜尋頁面）、`www.bing.com`（Bing 圖片）、`www.reddit.com`、`api.klipy.com`（使用你的 Klipy 金鑰）、`api.giphy.com`（使用你的 GIPHY 金鑰）。它們回應的 GIF 和圖片會從其所在位置載入。這些網站會看到你的 IP 位址，就像任何搜尋一樣。對 Reddit 的請求會標明來自 aGoldenReaction；其他則使用一般瀏覽器名稱。
- **✦ AI 搜尋**（僅當你在 設定 → AI/Internet 中選擇一個 AI，預設為 Off，並開啟 ✦ AI 搜尋）：你的文字，以及最多 40 個候選項的小靜態幀，會連同你的金鑰傳送到你選擇的 AI。**Claude:** `api.anthropic.com`；**OpenRouter:** `openrouter.ai`；**Other service:** 你輸入的地址；**On this PC (Ollama):** `127.0.0.1:11434`，它從不離開你的電腦。如果勾選了多個，每次搜尋都會詢問哪一個來回應。
- **複製給 Discord / 儲存 / 拖曳出去：** 從其所在位置下載該 GIF 或圖片（已開啟的會在開啟後稍後抓取，以便可以拖曳）。如果開啟 **Shrink for Discord**，超過限制的文件將是同一網站的較輕量副本。
- **WebDAV / Nextcloud**，僅當你開啟了使用 WebDAV 位置的備份且 Internet 開啟時：備份副本，傳送到你輸入的地址，並使用你提供的使用者名稱和密碼。
- **更新檢查：** `github.com`：此儲存庫的「最新發布」地址指向的地方（即最新版本），以及你按下 Update 時該檔案的直接下載連結。GitHub 不會將這兩者計入其每小時限制；如果它說「太多」，應用程式會告訴你何時可以重試。
- **Open the page:** 在你的瀏覽器中開啟，僅當你點擊時。

- **aGoldenHub 卡片與列**（設定 → aGoldenHub）：卡片會顯示其中一個其他公開的 aGolden 應用程式，並附有連結至
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 列**（預設為關閉）會新增一個可切換這些應用程式的列。兩者皆為
  純連結：在您點擊其中一個之前，不會載入或傳送任何內容。

以上就是程式碼中所有位址的完整清單。沒有帳戶、沒有廣告、沒有分析功能，也沒有日誌伺服器：錯誤日誌會保留在您的電腦上。如果您添加了 AI 金鑰，它會保留在您的裝置上，並僅傳送至其對應的服務（若為付費金鑰，每次搜尋都會在您該服務上的帳戶產生少量費用）。

## 彈出視窗與命令視窗

每個問題與訊息都是應用程式自有的彈出視窗，具有其獨特外觀。命令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明此事及其作用：當更新正在安裝時（**Update to v…**、**Force update**，或 **Install right away when I press Check for updates**：Windows 自有的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe，重新開啟應用程式並關閉自身），以及在危險區域中的 **Reset the app** / **Uninstall**（在應用程式關閉後完成任務）。

**Force close**（當已開啟一份副本時再開啟第二份副本時提供）：如果已開啟的副本以管理員身份執行且 Windows 拒絕關閉它，彈出視窗會說明此情況並先詢問。只有在按下 **Yes** 後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他操作。**No** 則保持一切不變。

關閉 **Internet**，或將 AI 設定為 **Off** 時，會先顯示一個彈出視窗，列出在此應用程式中停止的所有功能。**Move…**（應用程式所在位置）會先詢問，並顯示從哪裡移動到哪裡。

**Quit …?** 問題（在 **Ask before quitting** 開啟時顯示）有一個 **Don't ask again** 方框：勾選它並按下 **Quit** 會關閉 **Ask before quitting**，而設定會將其重新開啟。其他彈出視窗沒有此方框；危險區域以及任何移動或刪除檔案的操作每次都會詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容都在此儲存庫中（`desktop/` 和 `web/`）。
- **由 GitHub 建置：** 每個版本都由 GitHub Actions 從此程式碼（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上（Windows 和 Linux）建置；沒有任何手動上傳。每個版本都會標註 commit 並連結到確切的建置。
- **簽名證明：** GitHub 會簽署記錄，說明哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256 值，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 此應用程式沒有用於傳送日誌或報告的位址。
- **自行建置：** fork 此儲存庫並執行 *Build apps* workflow，或在您的 PC 上執行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **Reset the app** 和 **Uninstall** 無法復原：它們會刪除您的 Favorites、您的金鑰以及您記憶中的搜尋記錄，並包含其設定與錯誤日誌。**您儲存的檔案會保留**，除非您勾選下方的方框，Backup 的副本（`Backups`，以及您選擇的位置）也會保留：如果您希望它們消失，請自行刪除。

**從應用程式：** Settings → **Danger zone**（深紅色，摺疊狀態直到您開啟它）。按下一個按鈕 3 次，然後應用程式
會再次詢問並顯示精確哪些內容會被移除、哪些會保留；除非您說 Yes，否則不會發生任何事。

- **Reset the app** 會清空其 `Settings` 資料夾並再次開啟它。
- **Uninstall** 會移除其 `Settings` 和 `bin`、其捷徑以及 Windows 的開機啟動（Linux：登入時啟動），然後告訴您
  .exe 的位置（只有當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  **您儲存的檔案會保留**，除非您勾選 **Also delete my saved files (N files, X MB)**（預設未勾選）。您自行選擇的資料夾
  永遠會保留。只有當應用程式資料夾內沒有剩餘內容時，該資料夾才會被移除。

**手動操作：**

**Windows：** 關閉它（也可從系統匣關閉），並刪除您放置 `aGoldenReaction.exe` 的任何位置，然後刪除 `C:\Users\<you>\aGolden\aGoldenReaction`
（其 `Files` 資料夾包含您儲存的內容：如果您想保留，請保留它）。如果您開啟了 *Start with Windows*，請先關閉它。

**Linux：** 關閉它（也可從系統匣關閉），並刪除 `aGoldenReaction.AppImage`，然後刪除 `~/aGolden/aGoldenReaction`。如果您開啟了 *Start when I sign in*，
請先關閉它（或刪除 `~/.config/autostart` 中的相關檔案）。儲存在系統金鑰環中的金鑰會保留在那裡，直到您使用桌面環境的金鑰環應用程式移除它為止。

## 備註

- Windows 10 / 11 (64-bit) 和 Linux (64-bit)。目前尚無 Android 版本。
- 這些來源有其各自的服務條款；應用程式會開啟它們的標準搜尋頁面（或使用您自己的金鑰存取其 API），方式與您直接操作相同。若某網站變更了其頁面結構，該來源可能會停止運作，直到應用程式更新為止。
- 您新增的金鑰（您的 AI 金鑰、Klipy、GIPHY）會儲存在您的裝置上，並僅傳送至其對應的服務。
- 這是一個業餘專案，以現狀提供，不附帶任何保證。
- 發現錯誤？[開啟一個 issue](../../issues/new/choose)（請不要在其中包含個人資訊）。遇到安全性問題？請參閱 [SECURITY.md](.github/SECURITY.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。每個版本也會列出自上一個版本以來變更的檔案，並附上逐行比較的連結。

## 授權

[MIT](LICENSE).

## 關於

快速尋找反應 GIF 和圖片，收藏最愛，並貼上到 Discord。支援 Windows 和 Linux。無需帳號，無追蹤。
