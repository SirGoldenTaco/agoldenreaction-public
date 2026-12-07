<!-- source-sha256: 184b27f9b64a72916ee624b7a6e523b62ab84664a0bd51766084a790788dad19 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenReaction

快速找到合适的反应 GIF 或图片，保存你的收藏，并将其粘贴到 Discord 中。适用于 Windows 和 Linux。

免费且开源。下载内容由 GitHub 基于此仓库中的代码构建，你可以自行验证 (参见 [自行验证](#checking-it-yourself))。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语（巴西）、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。除了英语之外，所有语言都是使用本地 AI 模型翻译的，然后
进行了检查：少数几行可能仍然是英文，或者读起来可能有些生硬。欢迎更正（打开 issue）。

该应用会以您设备的语言打开（如果设备有），否则以英文打开。**设置 → 语言** 可以随时更改它：一个可以折叠的菜单，带有搜索框，每种语言都以其自身名称书写。所有文本都在应用本身中 (`web/lang/`)：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人类大脑，测试与想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与想法

## 预览

<table>
<tr><td align="center" valign="top"><a href="(L1)"> <img src="docs/screenshots/reaction-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="(L2)"> <img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Settings (everything off)</b></td></tr>
</table>

<sub>这些截图是使用此代码制作的应用界面（名称旁边的 *Web* 标签表示它们是在预览模式下拍摄的）。 故意没有截取搜索结果的图片：那样会显示其他人的照片。</sub>

## 首次启动

第一次启动 (L1) (以及更新后的一次)，一个简短的 **Start setup** (L2) 会逐屏浏览每个设置。除非您更改它，否则没有任何更改；**Skip the start setup** (L3) 会保持所有设置不变，Settings → Start setup → **Run the start setup again** (L4) 会再次显示它。**Ask before quitting** (L5) (Settings, off) 会使关闭窗口和退出时先询问确认。

## 它能做什么

- **用你自己的话搜索**（“惊讶的皮卡丘”，“构建终于通过时我的反应”），用于 GIFs、图片或两者兼有。
- **你选择的来源：** **Tenor**、**网络** (Bing Images)、**Reddit** (r/reactiongifs, r/reactionpics, r/HighQualityGifs) 和 **Klipy** 或 **GIPHY**，使用你自己的免费密钥。 **一开始没有启用任何来源**：在 *设置 → 来源* 中选择它们。
- **安全搜索：** 除非你开启 *显示成人内容*（默认关闭），否则成人结果不会显示。
- **Claude (可选，默认关闭)：** 使用你自己的 Claude API 密钥，Claude 会将你的描述转化为正确的搜索和表情包名称，然后查看候选结果并将最匹配的结果放在前面。 你需要向 Anthropic 支付搜索费用。 它的答案会在此设备上保留一周，因此再次搜索无需付费 (*忘记 Claude 保存的答案* 会清除它们)。
- **AI 保持隐藏，直到你想要它。** 设置 → **显示 AI 功能** 默认关闭：直到你开启它，应用程序中的任何地方都不会显示关于 AI 的信息，所有 AI 设置都关闭，并且没有任何内容会被发送到 AI。
- **然后：** **复制用于 Discord** 将文件本身复制到剪贴板（在 Discord 中使用 Ctrl+V 上传，仍然是动画；在 Linux 上需要 `wl-clipboard` 或 `xclip`，否则会复制其链接并且应用程序会提示你）。 **保存** 它，将其保存在 **收藏夹** 中（✕ 移除一个），或 **复制链接**。
- **记住我的搜索 (可选，默认关闭)：** 你的上次搜索记录显示在搜索框下方，仅存储在本设备上（✕ 忘记一个，清除全部会忘记所有）。 关闭：搜索后不会保存任何内容。 关闭会询问是否要忘记已保存的搜索记录。
- **在结果中播放 GIFs (可选，默认关闭)：** 关闭时，结果是静态图片，直到你指向其中一个（减少数据）。 无法加载的 GIF 或图片会显示 *无法加载*。
- **更新：** *检查更新*（顶部按钮）。 *应用程序打开时检查更新* 和 *当我按下检查更新时立即安装*（设置 → 更新）是可选的（默认关闭）。
- **你的外观：** 浅色、深色和 AMOLED 主题、文本大小、托盘选项和 *开机启动*（Linux：*登录时启动*），全部默认关闭。 在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，需要一个扩展）。

**一切都从关闭状态开始。** 第一次打开应用程序时，设置中的每个来源和每个开关都处于关闭状态，并且应用程序不会联网，直到你开始搜索或按下 *检查更新*。 主题会跟随你的设备的浅色/深色设置，直到你选择一个。

## 下载并运行

### Windows 10 / 11 (64 位)
1. 从 [最新版本](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) 下载 **`aGoldenReaction.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（每年都需要为此付费），因此 Windows 可能会显示 *"Windows 保护了您的电脑"*：点击 **更多信息 → 仍然运行**。为了确保该文件确实是由此代码构建的，请参阅 [自行检查](#checking-it-yourself)。

### Linux (64-bit)
1. 从 [最新版本](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest) 下载 **`aGoldenReaction.AppImage`**。
2. 使其可执行：右键单击 → 属性 → *允许将文件作为程序执行*，或 `chmod +x aGoldenReaction.AppImage`。
3. 打开它。无需安装，无需管理员权限。如果无法打开，请从终端启动以查看原因；某些系统需要 FUSE 2 才能运行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

目前还没有 Android 版本。或者，一旦 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 上列出，就从那里安装。

.exe 文件和 AppImage 文件可以从您放置它们的任何文件夹运行，并且您可以随时移动它们：应用程序保存的内容在其自己的文件夹中（请参阅 [它保存的位置](#where-it-keeps-things)），绝不在其旁边。

## 数据存储位置

- **Windows:** 应用的所有数据都保存在您 Windows 账户下的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenReaction`：
  `Settings`（其设置、收藏夹、Claude 保存的回复、您添加的密钥；如果您开启该选项，则保存您的搜索记录）、`Files`（您保存的内容，除非您选择另一个文件夹）以及，如果应用需要辅助程序，`bin`（每次启动前都会检查其 SHA-256；没有任何程序从临时文件夹运行）。只有您的账户可以打开它，因此共享 PC 上的每个账户都有自己的数据。
- **Linux:** 相同，位于 `~/aGolden/aGoldenReaction`。
- **.exe（或 AppImage）可以位于任何文件夹中**，您可以随时移动它：没有任何东西依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移:** 其设置将从 `%APPDATA%\aGoldenReaction` (Linux `~/.config/aGoldenReaction`) 迁移到这里；
  只有在复制检查通过后，旧文件夹才会被删除。早期版本使用的仍然包含文件的文件文件夹将继续使用（没有任何东西自行移动）。
- **密钥（您的 Claude、Klipy 和 GIPHY 密钥）以加密方式保存:** 在 Windows 上使用 Windows 账户自身的保护 (DPAPI)，在 Linux 上使用
  系统密钥环（如果没有密钥环：仅在应用运行时，因此下次您需要重新输入）。
  早期版本以明文保存的密钥将在首次读取时进行加密。

**设置 → 更改…** 选择另一个文件夹；**使用默认值** 返回。当您更改它时，应用会询问是否要移动已保存的内容：不会从您选择的文件夹移动任何内容（仅从其自身的 Files 文件夹）；该文件夹中的任何其他内容都保持不变，如果它没有自己的内容，则不会询问任何内容。设置 → **此应用文件夹** → **打开** 显示应用本身的位置。

## 它在您的电脑上涉及的内容

### Windows
| | |
|---|---|
| **读取** | 不会读取您电脑上除了自身设置之外的任何内容。 |
| **来自 aGoldenHub 的说明** | 在应用程序运行时，它会大约每两秒检查其 `Settings` 文件夹中的两个小注释文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用程序之前留下，或者当您选择其 **强制关闭** 时，第二个应用程序副本会留下该文件（打开的副本然后以正常方式退出），以及 `raise.txt`，由 aGoldenHub 在应用程序已经打开时点击它时留下（它会显示在最前面）。该应用程序会删除注释并从中不读取任何内容；它也会在启动时删除残留的注释。没有任何数据会上传到网络。 |
| **写入** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings`（设置、收藏夹、您添加的密钥、Claude 保存的答案；如果您开启该功能，则为您的搜索）以及您保存在 `C:\Users\<you>\aGolden\aGoldenReaction\Files`（或您选择的文件夹）中的内容。在您选择的更新安装时：新的 `.exe` 文件会替换旧的 `.exe` 文件。 |
| **对 Windows 的更改** | 仅当您开启 *开机启动* 时：在您的用户启动列表中添加一项（任务管理器 → 启动应用），在您关闭它时移除。 |
| **管理员权限** | 从未要求。 |

### Linux
| | |
|---|---|
| **读取** | 不会读取您系统之外的任何内容，仅限于其自身设置。 |
| **写入** | `~/aGolden/aGoldenReaction/Settings`（设置、收藏夹、您添加的密钥、Claude 保存的回复；如果您开启该功能，则为您的搜索记录）以及您保存在 `~/aGolden/aGoldenReaction/Files`（或您选择的文件夹）中的内容。在您选择的更新期间：新的 `.AppImage` 会下载到您正在运行的 `.AppImage` 旁边并覆盖它。 |
| **对您系统的更改** | 仅当您开启 *开机自启动* 时：在 `~/.config/autostart` 中创建一个文件，关闭时移除。 |
| **管理员权限** | 从未要求。 |

## 它通过互联网发送的内容

**默认情况下：** 什么都不发送。它打开时不会从互联网加载任何内容（拼写检查器已关闭）。只有在您按下 *检查更新*，或者如果您开启 *在应用程序打开时检查更新*，它才会检查更新。它绝不会自行安装：您按下更新，除非您开启 *当我按下检查更新时立即安装*（然后您启动的检查会安装找到的内容）。

所有其他操作仅在您使用该功能时发生：

- **搜索**（仅在您启动搜索时）：**您的文字** 会发送到您开启的来源：`tenor.com`（其搜索页面）、`www.bing.com`（Bing 图片）、`www.reddit.com`、`api.klipy.com`（使用您的 Klipy 密钥）、`api.giphy.com`（使用您的 GIPHY 密钥）。它们返回的 GIF 和图片是从它们所在的位置加载的。这些网站会看到您的 IP 地址，就像任何搜索一样。发送到 Reddit 的请求会说明它们来自 aGoldenReaction；其他网站使用正常的浏览器名称。
- **Claude（可选，关闭）：** 仅在您开启它并添加您的密钥时：您的文字和最多 40 个候选静态帧会发送到 `api.anthropic.com`。
- **复制到 Discord / 保存：** 从其所在位置下载该 GIF 或图片。
- **更新检查：** `github.com`：指向此仓库的“最新发布”地址（即最新版本），以及您按下更新时文件的纯下载链接。GitHub 不会将这两者计入其每小时限制；如果它曾经显示“过多”，应用程序会告诉您再次尝试的时间。
- **打开页面：** 仅在您单击它时在您的浏览器中打开它。

- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：卡片显示另一个公共 aGolden 应用程序，并链接到
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在应用程序底部显示 aGoldenHub 栏**（默认关闭）会添加一个遍历它们的栏。两者都是
  纯链接：在您单击其中一个链接之前，不会加载或发送任何内容。

这是代码中完整的地址列表。没有帐户、没有广告、没有分析也没有日志服务器。如果您添加了 Claude API 密钥，它将保留在您的设备上，并且仅发送到 `api.anthropic.com`（每次搜索会在您的 Claude Console 帐户上产生少量费用）。

## 弹出窗口和命令窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。 命令窗口仅在两种情况下显示，并且应用内弹出窗口会先说明它会做什么：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自己的命令提示符等待应用关闭，将新版本替换旧 .exe 文件，再次打开应用并关闭自身），以及在危险区域中进行 **重置应用** / **卸载** 操作（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个已经打开时提供）：如果打开的副本以管理员身份运行并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。 只有在按下 **是** 之后，应用才会启动 Windows PowerShell 一次，不显示窗口，以向 Windows 请求管理员权限（Windows 会显示自己的问题）并关闭该副本；不会运行其他任何程序。 **否** 会保持所有内容不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。 没有其他弹出窗口具有此复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 检查它

- **代码：** 应用运行的所有内容都位于此仓库中 (`desktop/` 和 `web/`)。
- **由 GitHub 构建：** 每个发布版本都由 GitHub Actions 从此代码构建而来 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的机器上（Windows 和 Linux）；没有任何内容手动上传。每个发布版本都会命名提交并链接到确切的构建。
- **签名证明：** GitHub 签署了记录，表明哪个构建生成了每个文件。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 和 VirusTotal：** 每个发布版本都会列出每个文件的 SHA-256 值，并链接到其 VirusTotal 扫描结果（大约 70 个杀毒引擎）。
- **没有日志服务器：** 该应用没有发送日志或报告的地址。
- **自行构建：** 分叉仓库并运行 *Build apps* 工作流，或在您的电脑上（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除您的收藏夹、密钥和记住的搜索，以及其设置。**您保存的文件会保留**，除非您勾选下面的复选框。

**从应用内：** 设置 → **危险区域**（深红色，折叠状态，直到您打开它）。按按钮 3 次，然后应用会
再次询问并显示将删除和保留的内容；除非您说“是”，否则不会发生任何情况。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式以及 Windows 启动项（Linux：在登录时），然后会告诉您
  .exe 文件在哪里（只有当它位于应用的文件夹内时才会被删除；否则您需要自行删除）。
  **您保存的文件会保留**，除非您勾选 **同时删除我保存的文件 (N 个文件，X MB)**（默认未勾选）。您
  自己选择的文件夹始终会保留。应用的文件夹只有在其内部没有任何内容时才会删除。

**手动删除：**

**Windows：** 关闭它（包括托盘中的图标），然后删除您放置的 `aGoldenReaction.exe`，再删除 `C:\Users\<you>\aGolden\aGoldenReaction`
（其 `Files` 文件夹包含您保存的内容：如果您想保留它，请保留它）。如果您启用了 *开机启动*，请先将其关闭。

**Linux：** 关闭它（包括托盘中的图标），然后删除 `aGoldenReaction.AppImage`，再删除 `~/aGolden/aGoldenReaction`。如果您启用了 *登录时启动*，
请先将其关闭（或删除其在 `~/.config/autostart` 中的文件）。存储在系统密钥环中的密钥将保留在那里，直到您使用桌面密钥环应用将其删除。

## Notes

- Windows 10 / 11 (64 位) 和 Linux (64 位)。目前没有 Android 版本。
- 资源拥有各自的使用条款；应用会打开它们的正常搜索页面（或使用您自己的密钥打开它们的 API），就像您手动操作一样。如果某个站点更改了其页面，则该资源可能会停止工作，直到应用更新为止。
- 您添加的密钥（Claude、Klipy、GIPHY）保留在您的设备上，并且仅发送到它们各自的服务。
- 这是一个业余项目，按原样提供，不提供任何保证。
- 发现错误？[打开 issue](../../issues/new/choose)（请勿包含个人详细信息）。安全问题？请参阅 [SECURITY.md](.github/SECURITY.md)。

## 更新内容

请参阅 [CHANGELOG.md](CHANGELOG.md)。每个版本还会列出自上一个版本以来更改的文件，并提供指向逐行比较的链接。

## Licence

[MIT](LICENSE)。

## About

快速查找反应 GIF 和图片，保存收藏夹，并将它们粘贴到 Discord 中。Windows 和 Linux。无需帐户，无需跟踪。 🥳
