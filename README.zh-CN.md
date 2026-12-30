<!-- source-sha256: e01f593555efa70216db6aa6373e553fa21e491f1f78362b258aa57b539646df -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenReaction" width="100%"></p>

# aGoldenReaction

快速找到合适的反应 GIF 或图片，保存你的收藏，并粘贴到 Discord 中。适用于 Windows 和 Linux。

免费且开源。下载版本由 GitHub 基于本仓库中的代码构建，你可以自行验证（参见 [自行检查](#checking-it-yourself)）。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 和 繁體中文。除英语外，其余语言均由本地 AI 模型翻译，
随后经过人工校对：部分行可能仍保留为英文，或读起来略显生硬。欢迎提出修正建议（请提交 issue）。

应用启动时会使用设备语言（如果支持），否则使用英语。**设置 → 语言**可随时更改：这是一个可折叠的菜单，包含搜索框，每种语言都以其自身名称显示。所有文本都位于应用内部（`web/lang/`）：没有在线翻译，也没有下载内容。

## 特别感谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/reaction-find-dark.png"><img src="docs/screenshots/reaction-find-dark.png" width="420" alt="查找"></a><br><b>查找</b></td><td align="center" valign="top"><a href="docs/screenshots/reaction-settings-dark.png"><img src="docs/screenshots/reaction-settings-dark.png" width="420" alt="设置 （全部关闭）"></a><br><b>设置 （全部关闭）</b></td></tr>
</table>

<sub>这些截图是该应用基于此代码生成的自身界面（其名称旁的小 *Web* 标签表示它们是在预览模式下截取的）。有意未提供搜索结果的截图：因为那会显示其他人的图片。</sub>

## 首次启动

首次打开时（以及更新后一次），简短的**开始设置**会引导您完成各项设置：这是一条可跳转的步骤路径，每步的设置以大卡片形式呈现，旁边显示您所做的更改及**撤销**选项，且“返回”和“下一步”始终可见。除非您主动更改，否则不会有任何变化；**跳过开始设置**将保持所有设置不变，而通过 设置 → 开始设置 → **再次运行开始设置** 可重新显示该流程。**从另一个 aGolden 应用导入设置**（初始为关闭状态，仅当此计算机上的另一个 aGolden 应用已保存其外观时显示）会复制该应用的主题、语言、aGoldenHub 栏和窗口开关；所有数据均不会离开计算机。**退出前询问**（位于 设置 中，初始为关闭）会在点击 X 或退出时先进行确认。

要进行搜索，请至少开启一个 来源（**设置 → 来源**）以及 **Internet**（**设置 → AI/Internet**）：两者初始均为关闭状态。

## 功能

- **用自己的话搜索**（例如“惊讶的皮卡丘”、“当构建终于通过时我的样子”），搜索 GIF 动图、图片或两者皆有。
- **由你选择的来源：** **Tenor**、**网络**（Bing 图片）、**Reddit**（r/reactiongifs, r/reactionpics, r/HighQualityGifs），以及使用你自己的免费密钥的 **Klipy** 或 **GIPHY**。**默认均未开启**：请在 *设置 → 来源* 中进行选择。
- **我的文件夹（可选，默认关闭）：** 一个存放你自己反应图片和 GIF 动图的文件夹（设置 → 来源，最多三级目录）。文件名与你的搜索词匹配的内容会显示在 *来自我的文件夹* 下。其中的内容不会被修改或发送到任何地方。
- **安全搜索：** 除非你开启 *显示成人内容*（默认关闭），否则不会显示成人内容。
- **互联网（设置 → AI/互联网，默认关闭）：** 当此功能关闭时，除了更新检查（它们有独立的开关）外，应用内的任何内容都不会联网，因此搜索需要开启此功能。先关闭此功能可以看到哪些操作会停止。
- **✦ AI 搜索（可选，AI 默认关闭）：** 在 **设置 → AI/互联网 → 谁回答 ✨** 中，选择 **Claude**（使用你自己的密钥）、**OpenRouter**（使用你自己的密钥）、**其他服务**（输入一个 OpenAI 兼容的地址和密钥）或 **本机（Ollama）**（数据不会离开你的电脑），然后开启 **✦ AI 搜索**。AI 会将你的描述转化为正确的搜索词和梗名，然后查看候选结果并将真正的匹配项排在前面，并附上简短的原因说明。如果使用付费服务，你将按每次搜索向该服务付费。可以勾选多个服务：这样每次搜索都会询问由哪个服务回答。其回答会在本设备上保留一周，因此再次进行相同搜索不产生费用（*忘记 AI 的保留回答* 会清除它们）。当 AI 处于关闭状态时，不会显示 ✦ 按钮，且永远不会向 AI 发送任何内容。
- **打开一个** 会在结果旁边显示它及其按钮：← → 切换到前一个或后一个，Enter 将其复制用于 Discord，并且你可以直接将图片拖入 Discord。**更多类似内容** 会根据其名称进行搜索。**快速情绪**（设置 → 搜索，默认关闭）会在搜索框下方添加一键搜索（Yes, No, Laugh, Shocked…）。
- **然后：** **复制用于 Discord** 会将文件本身放入剪贴板（在 Discord 中按 Ctrl+V 即可上传，且仍保持动画状态；在 Linux 上这需要 `wl-clipboard` 或 `xclip`，否则将复制其链接，应用会提示这一点）。**保存** 它，将其保留在 **收藏夹** 中（✕ 可移除单个），或 **复制链接**。
- **Discord 的上传限制**（设置 → Discord：10、50 或 500 MB，默认 10）：打开的 GIF 动图会显示是否符合限制，**符合 Discord** 会排除已知过大的文件，而 **为 Discord 压缩**（默认关闭）会复制网站提供的较轻版本（Tenor、Klipy 和 GIPHY 提供此功能），如果没有则复制链接。应用不会重新编码 GIF 动图。
- **收藏夹作为架子：** 每个你创建的集合一个架子，带有标签以及跨名称、标签和集合的搜索。**统计我使用的收藏夹**（设置 → 收藏夹，默认关闭）会添加“最常用”和“最近使用”架子；它仅在本设备上计数（*忘记计数* 会清除它们）。
- **记住我的搜索（可选，默认关闭）：** 你最近的搜索会显示在搜索框下方，仅在本设备上（✕ 可忘记单个，全部清除可忘记所有）。关闭时：搜索后不会保留任何内容。关闭此功能时会询问是否忘记已保留的内容。
- **在结果中播放 GIF（可选，默认关闭）：** 关闭时，结果在你指向某一项之前仍为静态图片（数据量更少）。无法加载的 GIF 动图或图片会显示 *无法加载*。
- **更新：** *检查更新*（顶部的按钮）会打开一个显示每个步骤的屏幕；当前正在发生的事情会保持在顶部。*应用启动时检查更新*、*当我按下检查更新时立即安装* 和 *自动关闭更新屏幕*（设置 → 更新）是可选的（默认关闭）。如果更新下载中断、不是程序或磁盘已满无法容纳，则会被拒绝并说明原因。
- **备份（可选，默认关闭）：** 设置旁边的保存图标。应用设置的一份副本（你的密钥仅在用密码锁定的副本中）会发送到你选择的位置：**一个文件夹**（OneDrive、Google Drive 或 Dropbox 文件夹也可用）、**一个 USB 驱动器**（插入时复制）或 **WebDAV / Nextcloud**（仅在互联网开启时），每次更改、每天一次或仅在你按下时。**用密码锁定** 会加密副本（AES-256-GCM，密钥由你的密码通过 scrypt 生成）；**比较** 会显示副本会更改什么，而 **恢复** 会还原它。副本保存在 `C:\Users\<you>\aGolden\aGoldenReaction\Backups`（Linux 为 `~/aGolden/aGoldenReaction/Backups`）以及你选择的位置。
- **日志：** 应用仅在本机上保留一份简短的自身错误列表（`Settings\logs\errors.txt`，最多 512 KB，保留一个较旧的文件；重置会清空它）。不会发送任何内容。**导出我的日志**（设置 → 日志）会先移除个人详细信息（你的用户名、此计算机的名称、你的主文件夹、电子邮件和互联网地址、密钥）后保存一份副本，并在你保存前显示它。
- **你的外观：** 与其他 aGolden 应用相同的外观：标签页作为顶行中连接的一排按钮，设置位于右侧。在宽窗口中，设置是一个面板：每个组都是 2 或 3 列中的一张卡片，顶部有一个搜索框（它也能找到近似匹配），底部横跨更新和危险区域。**应用所在位置** 显示 .exe（AppImage），带有 **显示** 和 **移动…**（在 Windows 中启动时，快捷方式会跟随它）。浅色、深色和 AMOLED 主题、文本大小、动效（默认关闭）、托盘选项和 *随 Windows 启动*（Linux：*登录时启动*），均默认关闭。在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，这是一个扩展）。
- **大文本和窄窗口：** 文本大小是窗口的实际缩放；顶行保持为一行（应用自身的项目先缩短，然后检查更新和设置变为图标），并且弹出窗口、消息和设置保持在窗口内。
- **触摸屏：** 向左或向右滑动以切换标签页。

**所有功能初始均为关闭状态。** 首次打开时，设置中的每个来源和每个开关都处于关闭状态，**Internet** 初始为关闭，**Who answers ✨** 初始为 **Off**，在开启 Internet 并启动搜索，或按 *Check for updates* 之前，应用不会联网。主题将跟随设备的浅色 / 深色设置，直到你手动选择为止。

## 下载并运行

### Windows 10 / 11 (64-bit)
1. 从[最新发行版](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest)下载 **`aGoldenReaction.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（这需要每年付费），因此 Windows 可能会提示 *"Windows 已保护你的电脑"*：点击 **更多信息 → 仍要运行**。若要确认该文件确实是由此代码构建的，请参阅[自行检查](#checking-it-yourself)。

### Linux (64-bit)
> **Linux 文件暂时下架。** 版本 1.11 的文件已于 2026 年 12 月 22 日下架，因为约 70 个病毒扫描程序中有 1 个将其标记。这看起来是误报，但在找到并修复原因之前不会重新上架。文件恢复后，以下步骤即可再次使用。[详情](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/tag/v1.11)。

1. 从[最新发行版](https://github.com/SirGoldenTaco/agoldenreaction-public/releases/latest)下载 **`aGoldenReaction.AppImage`**。
2. 使其可执行：右键 → 属性 → *允许作为程序执行*，或运行 `chmod +x aGoldenReaction.AppImage`。
3. 打开它。无需安装，也不需要管理员权限。如果无法打开，请从终端启动以查看原因；某些系统需要 FUSE 2 来运行 AppImage（Ubuntu 24.04 或更高版本：`sudo apt install libfuse2t64`）。

目前还没有 Android 版本。或者等 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 上架后从那里安装。

.exe 和 AppImage 可以从您放置它们的任何文件夹中运行，并且您可以随时移动它们：应用保存的内容位于其自己的文件夹中（参见[它在哪里保存内容](#where-it-keeps-things)），而不是与其相邻的位置。

## 数据存放位置

- **Windows:** 该应用保留的所有内容都位于您 Windows 账户下的一个文件夹中：`C:\Users\<you>\aGolden\aGoldenReaction`：
  `Settings`（其设置、收藏夹、AI 保留的回答、如果您添加的密钥（已加密）以及包含其自身错误的 `logs`；仅当您开启该功能时才包含您的搜索记录）、`Files`（您保存的内容，除非您选择了其他文件夹）、`Backups`（仅当您开启备份时）以及，如果应用需要辅助程序，`bin`（每次启动前都会与其 SHA-256 校验值进行比对；不会从临时文件夹运行任何内容）。只有您的账户可以打开它，因此共享电脑上的每个账户都有自己独立的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenReaction`。
- **.exe（或 AppImage）可以放在任何文件夹中**，并且您可以随时移动它：没有任何内容依赖于它的位置。它永远不会自行移动。
- **来自早期版本：** 其设置会从 `%APPDATA%\aGoldenReaction`（Linux 为 `~/.config/aGoldenReaction`）一次性迁移到这里；只有在副本经过检查后，旧文件夹才会被删除。早期版本使用且仍包含文件的文件文件夹将继续使用（没有任何内容会自行移动）。早期版本的 Claude 密钥不会被迁移：请在 设置 → AI/Internet 中重新添加。
- **密钥和密码（您的 AI 密钥、您的 Klipy 和 GIPHY 密钥，以及 WebDAV 和备份密码）均以加密方式保存：** 在 Windows 上使用 Windows 自身针对您账户的保护机制（DPAPI），在 Linux 上使用系统密钥环（如果没有密钥环：仅在应用运行期间保存，因此下次您需要重新输入）。早期版本以纯文本保存的密钥将在首次读取时进行加密。
- **AI 初始状态为关闭，Internet 初始状态为关闭。** 直到您在 设置 → AI/Internet 中选择 AI 之前，应用中任何地方都不会显示 ✦ 按钮，且永远不会向 AI 发送任何内容。

**设置 → 更改…** 选择另一个文件夹；**使用默认** 返回默认设置。当您更改时，应用会询问是否移动已保存的内容：不会从您选择的文件夹中移动任何内容（仅从其自身的 Files 文件夹中移动）；该文件夹中的其他内容保持不变，如果没有其自身的内容，则不会询问。设置 → **此应用的文件夹** → **打开** 显示其保存所有内容的文件夹，而 **应用所在位置** → **显示** 显示 .exe（AppImage）本身。**移动…** 在询问后，将 .exe（AppImage）放入您选择的文件夹：随 Windows 启动和指向它的快捷方式会随之移动，应用将从新位置重新启动，旧副本将被删除。其他内容不会移动。

## 它在你的电脑上会动什么

### Windows
| | |
|---|---|
| **读取** | 其自身设置。**我的文件夹**（仅当您选择了一个文件夹时）：其中图片和 GIF 动图的名称和大小（深入三级），以及名称与您输入的词语匹配的图片，以便显示它们。不会更改其中的任何内容。**启动设置**会在 `C:\Users\<you>\aGolden` 中查找其他 aGolden 应用保存的外观（`Settings\look.json`：主题、语言、aGoldenHub 栏、窗口开关），以提供**从另一个 aGolden 应用导入设置**选项；不会读取它们的其他任何内容。 |
| **来自 aGoldenHub 的笔记** | 在应用运行期间，它大约每秒两次在其自身的 `Settings` 文件夹中查找两个小型笔记文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用之前留下，或者当您选择此应用的第二个副本的**强制关闭**时由该副本留下（已打开的副本随后以正常方式退出）；以及 `raise.txt`，由 aGoldenHub 在应用已打开时您点击该应用时留下（应用会切换到前台）。应用会删除该笔记且不从中读取任何内容；启动时也会删除遗留的笔记。没有任何内容会上传到网络。 |
| **写入** | `C:\Users\<you>\aGolden\aGoldenReaction\Settings`（设置、收藏夹、如果您添加的密钥、AI 保留的回答、`logs` 中的错误日志，以及包含主题、语言、aGoldenHub 栏和窗口开关的 `look.json`，用于另一个 aGolden 应用的启动设置；仅当您开启该功能时包含您的搜索记录）以及您保存在 `C:\Users\<you>\aGolden\aGoldenReaction\Files`（或您选择的文件夹）中的内容。备份（仅当您开启时）：`Backups` 中的副本以及您选择的位置中的副本。对于**复制用于 Discord**和拖出单个文件：该单个文件的副本位于您的临时文件夹（`%TEMP%\aGoldenReaction`）中，两天后删除。在您选择的更新安装期间：新的 `.exe` 位于旧文件旁边，并就地替换。 |
| **对 Windows 的更改** | 仅当您开启*随 Windows 启动*时：在您的用户启动列表中创建一个条目（任务管理器 → 启动应用），关闭时删除。仅当您点击**移动…**（应用位置）时：您的 .exe 快捷方式（桌面、开始菜单、任务栏）将指向新位置。 |
| **管理员权限** | 从不请求。 |

### Linux
| | |
|---|---|
| **读取** | 其自身的设置。**我的文件夹**，仅当您选择了一个文件夹时（与 Windows 上相同）。**开始设置**会在 `~/aGolden` 中查找其他 aGolden 应用的已保存外观（`Settings/look.json`），以提供**从另一个 aGolden 应用导入设置**选项；不会读取它们的其他任何内容。 |
| **写入** | `~/aGolden/aGoldenReaction/Settings`（设置、收藏夹、您添加的密钥、AI 保留的回答、`logs` 中的错误日志以及 `look.json`；仅当您开启该功能时写入您的搜索记录）以及您保存在 `~/aGolden/aGoldenReaction/Files` 中的内容（或您选择的文件夹）。备份，仅当您开启该功能时：`Backups` 中的副本以及您选择的位置中的副本。对于**复制用于 Discord**和拖出文件：该单个文件的副本会放在临时文件夹中（大多数系统上为 `/tmp/aGoldenReaction`），两天后删除。在您选择的更新安装期间：新的 `.AppImage` 会下载到正在运行的文件旁边并覆盖重命名。 |
| **对系统的更改** | 仅当您开启*登录时启动*时：`~/.config/autostart` 中的一个文件，关闭时删除（**移动…**会将其指向新位置）。 |
| **管理员权限** | 从不请求。 |

## 它通过互联网发送的内容

**本身：** 无。应用打开时不会从互联网加载任何内容（拼写检查已关闭）。它只在你按下 *Check for updates* 时检查更新，或者如果你开启了 *应用启动时检查更新*，则每次打开时都会检查。它永远不会自行安装：你需要按下 更新，除非你开启了 *Install right away when I press Check for updates*（此时你发起的检查会安装它找到的内容）。

**Internet**（设置 → AI/Internet）初始状态为：关闭；在关闭期间，以下内容均不会联网（仅更新检查除外，它们有各自的开关，以及 AI **On this PC (Ollama)**，它永远不会离开你的电脑）。其他所有内容仅在 Internet 开启且你使用该功能时才会发生：

- **搜索**（仅当你发起搜索时）：**你的文字** 会发送到你已开启的来源：`tenor.com`（其搜索页面）、`www.bing.com`（Bing 图片）、`www.reddit.com`、`api.klipy.com`（使用你的 Klipy 密钥）、`api.giphy.com`（使用你的 GIPHY 密钥）。它们返回的 GIF 动图和图片会从原位置加载。这些网站会看到你的 IP 地址，这与任何搜索一样。对 Reddit 的请求表明来自 aGoldenReaction；其他请求使用普通的浏览器名称。
- **✦ AI 搜索**（仅当你在 设置 → AI/Internet 中选择了一个 AI，其初始状态为 Off，并开启 ✦ AI 搜索 时）：你的文字，以及最多 40 个候选项的小静帧，会连同你的密钥一起发送到你选择的 AI。**Claude:** `api.anthropic.com`；**OpenRouter:** `openrouter.ai`；**Other service:** 你输入的地址；**On this PC (Ollama):** `127.0.0.1:11434`，它永远不会离开你的电脑。如果勾选了多个，每次搜索都会询问由哪一个来回答。
- **复制用于 Discord / 保存 / 拖出一个：** 从原位置下载那一个 GIF 动图或图片（已打开的一个会在你打开后片刻获取，以便可以拖动）。如果开启了 **Shrink for Discord**，超过限制的文件将是来自同一网站的较轻量副本。
- **WebDAV / Nextcloud**，仅当你开启了使用 WebDAV 位置的 Backup 且 Internet 开启时：备份副本，发送到你输入的地址，并附带你提供的用户名和密码。
- **更新检查：** `github.com`：指向此仓库“最新发行版”地址的地方（即最新版本），以及当你按下 更新 时文件的直接下载链接。GitHub 对这两者都不计入其每小时限制；如果它 ever 说“太多”，应用会告诉你重试的时间。
- **Open the page:** 在你的浏览器中打开它，仅当你点击它时。

- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：卡片会展示其他公开的 aGolden 应用之一，并附带指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏**（初始为关闭状态）会添加一个用于浏览这些应用的栏。两者均为
  普通链接：在您点击之前，不会加载或发送任何内容。

以上就是代码中所有地址的完整列表。没有账户、没有广告、没有分析功能，也没有日志服务器：错误日志仅保留在您的计算机上。如果您添加了 AI 密钥，它将保留在您的设备上，并且只会发送到其所属的服务（如果使用付费密钥，每次搜索都会在您该服务的账户上产生少量费用）。

## 弹窗与命令窗口

每个问题和消息都是应用自身的弹窗，具有独特的外观。命令窗口仅在两种情况下显示，并且应用内的弹窗会首先说明这一点及其作用：在安装更新时（**更新到 v…**、**强制更新**，或**当我点击检查更新时立即安装**：Windows 自身的命令提示符会等待应用关闭，将新版本替换旧的 .exe，重新打开应用并自行关闭），以及在危险区域执行**重置应用** / **卸载**时（应用关闭后完成操作）。

**强制关闭**（当已有一个实例正在运行时，打开第二个副本会提供此选项）：如果正在运行的副本以管理员身份运行且 Windows 拒绝关闭它，弹窗会说明此情况并先询问。只有在点击**是**之后，应用才会启动一次 Windows PowerShell（无窗口），向 Windows 请求管理员权限（Windows 会显示其自身的询问）并关闭该副本；不会运行任何其他内容。**否**则保持一切不变。

关闭**互联网**，或将 AI 设置为**关闭**，会首先显示一个弹窗，列出此应用中所有停止的功能。**移动…**（应用所在位置）会先询问，显示从哪里移动到哪里。

**退出 …？** 询问（在**退出前询问**开启时显示）有一个**不再询问**复选框：勾选它并点击**退出**会关闭**退出前询问**，而设置会将其重新打开。没有其他弹窗有此类复选框；危险区域以及任何移动或删除文件的操作每次都会询问。

## 自行验证

- **代码：** 应用运行的所有内容都在此仓库中（`desktop/` 和 `web/`）。
- **由 GitHub 构建：** 每个版本都由 GitHub Actions 基于此代码（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上（Windows 和 Linux）构建；没有任何内容是通过手动上传的。每个版本都会注明提交并链接到确切的构建。
- **签名证明：** GitHub 会对生成每个文件的构建进行签名记录。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenReaction.exe -R SirGoldenTaco/agoldenreaction-public
  gh attestation verify aGoldenReaction.AppImage -R SirGoldenTaco/agoldenreaction-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都列出了每个文件的 SHA-256 值，并链接了其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **无日志服务器：** 该应用没有用于发送日志或报告的地址。
- **自行构建：** fork 该仓库并运行 *Build apps* 工作流，或在您的 PC 上运行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除应用

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除你的收藏夹、密钥和已记住的搜索记录，以及其设置和错误日志。除非你勾选下方的复选框，否则**你保存的文件会保留**，备份的副本（`Backups`，以及你选择的位置）也会保留：如果你想彻底清除，请自行删除。

**从应用内操作：** 设置 → **危险区域**（深红色，默认折叠，需展开）。连续按按钮 3 次，然后应用
会再次询问并明确显示哪些内容会被删除、哪些会保留；除非你点击“是”，否则不会执行任何操作。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开该文件夹。
- **卸载** 会移除其 `Settings` 和 `bin` 文件夹、快捷方式以及开机自启设置（Windows 下为开机自启；Linux 下为登录时自启），然后告知你
  .exe 文件的位置（仅当该文件位于应用文件夹内时才会被一并删除；否则请自行删除）。
  **你保存的文件会保留**，除非你勾选 **同时删除我保存的文件（N 个文件，X MB）**（初始状态为未勾选）。你自行选择的文件夹始终会保留。仅当应用文件夹内没有其他内容时，该文件夹才会被删除。

**手动操作：**

**Windows：** 关闭应用（也可从系统托盘关闭），然后删除你放置的 `aGoldenReaction.exe` 文件，接着删除 `C:\Users\<you>\aGolden\aGoldenReaction`
（其 `Files` 文件夹包含你保存的内容：如需保留请保留该文件夹）。如果你启用了 *随 Windows 启动*，请先将其关闭。

**Linux：** 关闭应用（也可从系统托盘关闭），然后删除 `aGoldenReaction.AppImage`，接着删除 `~/aGolden/aGoldenReaction`。如果你启用了 *登录时启动*，
请先将其关闭（或删除 `~/.config/autostart` 中的相应文件）。保存在系统密钥环中的密钥会一直保留，直到你使用桌面的密钥环应用将其移除。

## 备注

- Windows 10 / 11（64 位）和 Linux（64 位）。目前尚无 Android 版本。
- 各数据源有其自身的使用条款；应用会打开它们正常的搜索页面（或使用您自己的密钥调用其 API），方式与您直接访问相同。如果某个网站更改了其页面结构，该数据源可能会停止工作，直到应用更新为止。
- 您添加的密钥（您的 AI 密钥、Klipy、GIPHY）仅保留在您的设备上，并只发送到其对应的服务。
- 这是一个业余项目，按原样提供，不提供任何保证。
- 发现 bug？[提交 issue](../../issues/new/choose)（请勿在其中包含个人详细信息）。遇到安全问题？请参阅 [SECURITY.md](.github/SECURITY.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 更新内容

参见 [CHANGELOG.md](CHANGELOG.md)。每次发布还会列出自上次发布以来更改的文件，并附有逐行比较的链接。

## 许可证

[MIT](LICENSE).

## 关于

快速查找反应 GIF 动图和图片，收藏常用内容，并粘贴到 Discord 中。支持 Windows 和 Linux。无需账号，无数据追踪。
