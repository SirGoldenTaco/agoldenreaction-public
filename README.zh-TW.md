<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenReaction

快速找到合適的反應 GIF 或圖片，儲存您的最愛，並將其貼到 Discord 中。適用於 Windows 和 Linux。

免費且開源。下載內容由 GitHub 根據此儲存庫中的程式碼建立，您可以自行驗證 (請參閱 [自行驗證](#checking-it-yourself))。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：英語、法語、西班牙語、德語、葡萄牙語 (巴西)、義大利語、荷蘭語、波蘭語、俄語、
烏克蘭語、土耳其語、日語、韓語、簡體中文和繁體中文。除了英語之外，所有語言都是使用本地 AI 模型翻譯，然後
進行檢查：可能會有幾行文字仍然是英文，或者讀起來有些生硬。歡迎提供更正（開啟 issue）。

應用程式會以您的裝置語言開啟（如果有的話），否則則以英文開啟。**Settings → Language** 可以隨時更改它：一個可以摺疊的選單，帶有搜尋框，每種語言都以其自身名稱書寫。所有文字都包含在應用程式本身中 (`web/lang/`)：沒有任何內容是在網路上翻譯或下載的。

## 特別感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人腦、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人腦、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人腦、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人腦、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="(L1)"> <img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"> <img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>這些螢幕截圖是使用此程式碼製作的應用程式介面（名稱旁邊的小 *Web* 標籤表示它們是在預覽模式下拍攝的）。故意沒有截圖顯示搜尋結果：它們會顯示其他人的圖片。</sub>

## 首次啟動

第一次開啟 (L1) (以及更新後的一次)，一個簡短的 **Start setup** 會逐一瀏覽每個設定，一次一個畫面。除非您更改設定，否則不會有任何變更；**Skip the start setup** (L2) 會保持所有設定不變，而 Settings → Start setup → **Run the start setup again** (L3) 會再次顯示它。**Ask before quitting** (L4) (Settings，關閉) 會讓關閉視窗和退出應用程式先詢問確認。

## 功能

- **用你自己的話語搜尋**（例如「驚訝的皮卡丘」、「build 終於通過時的我」），尋找 GIF、圖片或兩者。
- **你選擇的來源：** **Tenor**、**網路** (Bing Images)、**Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) 和 **Klipy** 或 **GIPHY**，搭配你自己的免費金鑰。**一開始沒有啟用任何來源**：在 *Settings → Sources* 中選擇它們。
- **安全搜尋：** 除非你開啟 *Show adult results* (關閉)，否則成人內容不會出現。
- **Claude (可選，關閉)：** 搭配你自己的 Claude API 金鑰，Claude 將你的描述轉換為正確的搜尋和迷因名稱，然後檢視候選項目並將真實匹配項放在最前面。你需向 Anthropic 支付搜尋費用。其答案會在本機保留一週，因此再次搜尋無需付費 (*Forget Claude's kept answers* 可清除它們)。
- **AI 隱藏起來，直到你想要它。** Settings → **Show AI features** 預設關閉：直到你開啟它，應用程式中的任何地方都不會顯示任何 AI 相關內容，所有 AI 設定都關閉，且任何內容都不會傳送到 AI。
- **然後：** **Copy for Discord** 將檔案本身複製到剪貼簿 (在 Discord 中使用 Ctrl+V 上傳，仍然是動畫；在 Linux 上需要 `wl-clipboard` 或 `xclip`，否則會複製其連結並在應用程式中顯示訊息)。**Save** 儲存它，將其保存在 **Favorites** 中 (✕ 移除一個)，或 **Copy link**。
- **記住我的搜尋 (可選，關閉)：** 你的最後搜尋記錄顯示在搜尋框下方，僅在本機 (✕ 忘記一個，Clear all 忘記所有)。關閉：搜尋後不會保留任何內容。關閉時會詢問是否要忘記已保留的搜尋記錄。
- **在結果中播放 GIF (可選，關閉)：** 關閉時，結果是靜態圖片，直到你指向其中一個 (減少資料用量)。無法載入的 GIF 或圖片會顯示 *Couldn't load*。
- **更新：** *Check for updates* (頂部的按鈕)。*Check for updates when the app opens* 和 *Install right away when I press Check for updates* (Settings → Updates) 都是可選的 (關閉)。
- **你的外觀：** 淺色、深色和 AMOLED 主題、文字大小、托盤選項和 *Start with Windows* (Linux: *Start when I sign in*)，全部關閉。在 Linux 上，托盤圖示需要 AppIndicator 支援 (在 GNOME 上，需要一個擴充功能)。

**一切都從關閉狀態開始。** 第一次開啟應用程式時，Settings 中的每個來源和每個開關都關閉，並且應用程式在開始搜尋或按下 *Check for updates* 之前不會上線。主題會遵循你的裝置的淺色/深色設定，直到你選擇一個。

## 下載與執行

### Windows 10 / 11 (64 位)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) 下載 **`aGoldenReaction.exe`**。
2. 執行它。無需安裝。
3. 檔案未經過程式碼簽署（每年都需要花錢），因此 Windows 可能會顯示 *"Windows 保護了您的電腦"*：點擊 **更多資訊 → 仍然執行**。 若要確認檔案確實是由此程式碼建置，請參閱 [自行驗證](#checking-it-yourself)。

### Linux (64-bit)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) 下載 **`aGoldenReaction.AppImage`**。
2. 讓它可執行：右鍵點擊 → 屬性 → 勾選 *允許將檔案作為程式執行*，或 `chmod +x aGoldenReaction.AppImage`。
3. 打開它。無需安裝，不需要管理員權限。如果無法打開，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能執行 AppImage（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

目前尚無 Android 版本。或者，一旦 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 上列出，就可以從那裡安裝。

.exe 和 AppImage 可以在您放置它們的任何資料夾中執行，並且您可以隨時移動它們：應用程式保存的內容在其自己的資料夾中 (請參閱 [儲存位置](#where-it-keeps-things))，永遠不會與其放在一起。

## 資料儲存位置

- **Windows:** 應用程式儲存的所有資料都位於您 Windows 帳戶中的一個資料夾中，`C:\Users\<you>\aGolden\aGoldenReaction`：
  `Settings`（其設定、收藏夾、Claude 保留的回覆、您新增的金鑰；如果您啟用該選項，則為您的搜尋）、`Files`（您儲存的內容，除非您選擇另一個資料夾），以及如果應用程式需要輔助程式，則為 `bin`（每次啟動前都會檢查其 SHA-256；沒有任何程式碼會從臨時資料夾執行）。只有您的帳戶才能開啟它，因此共享電腦上的每個帳戶都有自己的資料夾。
- **Linux:** 與 Windows 相同，位於 `~/aGolden/aGoldenReaction`。
- **.exe（或 AppImage）可以位於任何資料夾中**，您可以隨時移動它：沒有任何內容取決於它的位置。它永遠不會
  自行移動。
- **從舊版本升級：** 其設定會從 `%APPDATA%\aGoldenReaction`（Linux `~/.config/aGoldenReaction`）移至此處一次；
  只有在確認複製後才會移除舊資料夾。舊版本使用的仍然包含檔案的檔案資料夾會繼續使用（沒有任何內容會自行移動）。
- **金鑰（您的 Claude、Klipy 和 GIPHY 金鑰）會加密儲存：** 在 Windows 上，使用 Windows 對您帳戶的保護（DPAPI），在 Linux 上則儲存在
  系統金鑰環中（沒有金鑰環：僅在應用程式執行期間，因此您下次需要重新輸入）。
  舊版本以明文儲存的金鑰會在第一次讀取時加密。

**設定 → 變更…** 選擇另一個資料夾；**使用預設值** 返回。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自己的 Files 資料夾移動）；任何其他內容都保留在該資料夾中，如果沒有自己的內容，則不會詢問。設定 → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在您的電腦上觸及的內容

### Windows
| | |
|---|---|
| **讀取** | 不會讀取您設定之外的任何資料。 |
| **來自 aGoldenHub 的說明** | 在應用程式執行期間，它大約每兩秒鐘會在其 `Settings` 資料夾中尋找兩個小筆記檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或當您選擇其 **強制關閉** 時，由該應用程式的第二個副本留下（開啟的副本會以正常方式退出），以及 `raise.txt`，由 aGoldenHub 在應用程式已經開啟時點擊該應用程式時留下（它會移到前景）。該應用程式會刪除筆記並不從中讀取任何內容；它也會在啟動時刪除剩餘的筆記。任何資料都不會上傳到線上。 |
| **寫入** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings`（設定、收藏夾、您新增的鍵、Claude 保留的回覆；如果您開啟該功能，則為您的搜尋）以及您在 `C:\Users\<you>\aGolden\aGoldenReaction\Files`（或您選擇的資料夾）中儲存的內容。在您選擇的更新安裝時：新的 `.exe` 檔案會放在舊檔案旁邊，並替換之。 |
| **對 Windows 的變更** | 只有當您開啟 *開機時啟動* 時：在您使用者帳戶的啟動列表中新增一個項目（工作管理員 → 開啟時啟動的應用程式），在您關閉它時移除。 |
| **管理員權限** | 從未要求。 |

### Linux
| | |
|---|---|
| **讀取** | 不會讀取您系統中除了自身設定以外的任何內容。 |
| **寫入** | `~/aGolden/aGoldenReaction/Settings`（設定、收藏、如果您新增金鑰，以及 Claude 保留的回覆；如果您開啟該功能，則為您的搜尋）以及您儲存在 `~/aGolden/aGoldenReaction/Files`（或您選擇的資料夾）中的內容。在您選擇的更新期間：新的 `.AppImage` 會下載到您執行的 `.AppImage` 旁邊並覆蓋它。 |
| **對您系統的更改** | 只有在您開啟 *登入時自動啟動* 時：`~/.config/autostart` 中的一個檔案，關閉時會移除。 |
| **管理員權限** | 從未要求過。 |

## 它透過網路傳送什麼

**本身而言：**什麼都不傳送。它開啟時不會從網路載入任何內容（拼寫檢查器已關閉）。只有在您按下 *檢查更新*，或如果您開啟 *應用程式開啟時檢查更新*，它才會檢查更新。它永遠不會自行安裝：您按下更新，除非您開啟 *我按下檢查更新時立即安裝*（然後您啟動的檢查會安裝它找到的內容）。

所有其他操作僅在您使用該功能時發生：

- **搜尋**（僅在您開始搜尋時）：**您的文字**會傳送到您開啟的來源：`tenor.com`（其搜尋頁面）、`www.bing.com`（Bing Images）、`www.reddit.com`、`api.klipy.com`（使用您的 Klipy 金鑰）、`api.giphy.com`（使用您的 GIPHY 金鑰）。它們回覆的 GIF 和圖片會從它們所在的位置載入。這些網站會看到您的 IP 位址，就像任何搜尋一樣。傳送到 Reddit 的請求會說明它們來自 aGoldenReaction；其他網站使用一般的瀏覽器名稱。
- **Claude（可選，關閉）：**僅在您開啟它並新增您的金鑰時：您的文字，以及最多 40 個候選者的靜態小影格，會傳送到 `api.anthropic.com`。
- **複製到 Discord / 儲存：**從其所在位置下載該 GIF 或圖片。
- **更新檢查：**`github.com`：此儲存庫的「最新版本」位址指向的位置（即最新版本），以及您按下更新時的檔案純下載連結。GitHub 不會將這兩者計入其每小時限制；如果它曾經顯示「過多」，應用程式會告訴您再次嘗試的時間。
- **開啟頁面：**僅在您點擊它時，在您的瀏覽器中開啟它。

- **aGoldenHub 卡片和欄**（設定 → aGoldenHub）：卡片會顯示其他公開的 aGolden 應用程式之一，並連結到 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 欄**（預設關閉）會新增一個瀏覽它們的欄。兩者都是純連結：直到您點擊其中一個連結，才不會載入或傳送任何內容。

這是程式碼中所有位址的完整列表。沒有帳戶、沒有廣告、沒有分析，也沒有日誌伺服器。如果您新增 Claude API 金鑰，它會停留在您的裝置上，並且僅傳送到 `api.anthropic.com`（每次搜尋都會在您的 Claude Console 帳戶上產生少量費用）。

## 彈出視窗和命令視窗

每一個問題和訊息都是應用程式自己的彈出視窗，具有獨特的外觀。命令視窗僅在兩種情況下顯示，且應用程式內彈出視窗會先告知其作用：在更新安裝時（**更新至 v…**、**強制更新** 或 **按下「檢查更新」時立即安裝**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊 .exe 檔案，重新開啟應用程式並自行關閉），以及在「危險區域」中進行 **重置應用程式** / **解除安裝** 操作（在應用程式關閉後完成任務）。

**強制關閉**（當您開啟第二個副本時，而第一個副本已開啟時提供）：如果開啟的副本以系統管理員身分執行，且 Windows 拒絕關閉它，則會出現彈出視窗告知您並先徵求您的同意。只有在按下 **是** 之後，應用程式才會一次性啟動 Windows PowerShell，且不顯示視窗，以向 Windows 請求系統管理員權限（Windows 會顯示自己的問題）並關閉該副本；不會執行任何其他操作。**否** 將保持所有設定不變。

**確認退出 …？** 提示（當 **退出前詢問** 已開啟時）有一個 **不再詢問** 核取方塊：勾選它並按下 **退出** 會關閉 **退出前詢問**，而「設定」則可以將其重新開啟。沒有其他彈出視窗具有此核取方塊；「危險區域」以及任何移動或刪除檔案的操作都會每次詢問。

## 檢查程式碼

- **程式碼：** 應用程式執行的所有程式碼都在這個倉庫中 (`desktop/` 和 `web/`)。
- **由 GitHub 建置：** 每個版本都是由 GitHub Actions 從此程式碼建置而成 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的機器上 (Windows 和 Linux)；沒有手動上傳任何內容。每個版本都會命名提交並連結到確切的建置。
- **簽署證明：** GitHub 會簽署記錄，指出哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 和 VirusTotal：** 每次發布都會列出每個文件的 SHA-256 雜湊值，並鏈接到 VirusTotal 掃描結果（約 70 個防病毒引擎）。
- **沒有日誌伺服器：** 此應用程式沒有向任何地址發送日誌或報告的功能。
- **自行構建：** 分支此倉庫並運行 *構建應用程式* 工作流程，或在您的電腦上（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **重置應用程式** 和 **解除安裝** 無法撤銷：它們會刪除您的收藏、金鑰和記住的搜尋，以及其設定。**您儲存的檔案會保留**，除非您勾選下方方塊。

**從應用程式中：** 設定 → **危險區域**（深紅色，摺疊直到您開啟它）。按一下按鈕三次，然後應用程式會再次詢問並顯示哪些內容會被刪除，哪些內容會保留；除非您說「是」，否則不會發生任何情況。

- **重置應用程式** 會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝** 會移除其 `Settings` 和 `bin`、其捷徑以及與 Windows 一起啟動（Linux：登入時），然後會告訴您
  `.exe` 檔案的位置（只有當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  **您儲存的檔案會保留**，除非您勾選 **同時刪除我儲存的檔案 (N 個檔案，X MB)**（預設未勾選）。您自行選擇的資料夾永遠會保留。應用程式的資料夾只有在其中沒有任何內容時才會被刪除。

**手動移除：**

**Windows：** 關閉它（包括從系統匣），然後刪除您放置的 `aGoldenReaction.exe`，然後刪除 `C:\Users\<you>\aGolden\aGoldenReaction`
（其 `Files` 資料夾包含您儲存的內容：如果您想要保留，請保留它）。如果您已開啟 *開機時自動啟動*，請先關閉它。

**Linux：** 關閉它（包括從系統匣），然後刪除 `aGoldenReaction.AppImage`，然後刪除 `~/aGolden/aGoldenReaction`。如果您已開啟 *登入時自動啟動*，
請先關閉它（或刪除其在 `~/.config/autostart` 中的檔案）。儲存在您的系統金鑰圈中的金鑰會保留在那裡，直到您使用桌面金鑰圈應用程式移除它。

## 注意事項

- Windows 10 / 11 (64 位元) 和 Linux (64 位元)。尚無 Android 版本。
- 來源有其自身的服務條款；應用程式會開啟其正常的搜尋頁面（或使用您自己的金鑰開啟其 API），就像您一樣。如果某個網站更改了其頁面，則在應用程式更新之前，該來源可能會停止運作。
- 您新增的金鑰（Claude、Klipy、GIPHY）會保留在您的裝置上，並且僅傳送到其各自的服務。
- 一個愛好專案，按原樣提供，不提供任何保固。
- 發現錯誤？[開啟一個 issue](../../issues/new/choose)（請勿包含個人詳細資訊）。安全問題？請參閱 [SECURITY.md](.github/SECURITY.md)。

## 變更內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。每次發布還會列出自前一個版本以來變更的檔案，並提供指向逐行比較的連結。

## 授權

[MIT](LICENSE)。

## 關於

快速尋找反應 GIF 和圖片，保存收藏，並將它們貼到 Discord。Windows 和 Linux。無需帳戶，無需追蹤。
