# RefPin · 浮页 · v0.6.0

**把图留在引用它的段落旁边。** RefPin 是一款本地优先的学术 PDF 阅读器，可在桌面或网页中使用，也可以通过 Chromium 扩展在论文原网页旁伴读。悬停引用即可预览，把需要比较的几张图钉在一起，就能接着往下读。

[English](./README.md) | 简体中文

[![Latest Release](https://img.shields.io/github/v/release/xxxpixel-x/RefPin?color=D97706&label=Release)](https://github.com/xxxpixel-x/RefPin/releases/latest)
[![CI](https://github.com/xxxpixel-x/RefPin/actions/workflows/ci.yml/badge.svg)](https://github.com/xxxpixel-x/RefPin/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/License-MIT-1C1917)](./LICENSE)
![Local-First](https://img.shields.io/badge/Local--First-offline_core-D97706)
![Platforms](https://img.shields.io/badge/Platforms-Windows%20%7C%20macOS%20%7C%20Linux-78716C)
![Chrome MV3](https://img.shields.io/badge/Chrome-MV3-78716C)

[**立即在线试玩 →**](https://xxxpixel-x.github.io/RefPin/) *（无需安装，内置《Attention Is All You Need》示例）* · [**下载桌面版与浏览器扩展**](https://github.com/xxxpixel-x/RefPin/releases/latest)

![RefPin 精读《Attention Is All You Need》：在第 5 页悬停 Figure 2 原位预览第 4 页插图，右侧钉板同时固定了 Table 1 与 Figure 1 并附带正文引用回链](./assets/hero-zh.png)

*读到第 5 页时悬停 `Figure 2` 即可原位预览，右侧钉板并排固定跨页的 `Table 1`（第 6 页）和 `Figure 1`（第 3 页）并附带正文引用回链，「本页关联」还会自动列出当前页引用的图表。*

## 快速开始

| 使用场景 | 入口 |
| --- | --- |
| **桌面版** · 在 Windows、macOS 或 Linux 上读本地 PDF | 选择含桌面安装包的 Release，下载对应系统的文件。[下载桌面版](https://github.com/xxxpixel-x/RefPin/releases) |
| **在线版** · 使用 iPad、其他平板或 Chromebook | 在浏览器中打开阅读器，选择本机 PDF 或内置示例即可开始。[打开在线阅读器](https://xxxpixel-x.github.io/RefPin/) |
| **浏览器扩展** · 在 Chrome 或 Edge 的论文原网页旁伴读 | 解压 `RefPin-Extension-v*.zip`，打开其中的离线安装向导 `INSTALL-GUIDE.html`。[下载扩展](https://github.com/xxxpixel-x/RefPin/releases/latest) |

## 为什么做 RefPin？

读到一半，作者让你看图 2、对照表 1，再把结果代入式 (3)。等翻齐了这几页，刚才读到哪一句往往已经忘了。遇到 [14]、(Vaswani et al., 2017)，或十页前定义过的缩写，也会有同样的问题。浮页把相关内容带到当前段落。确实需要跳页时，读完点一下就能回到刚才那一行。

![核心交互演示：悬停引用预览 Figure 2 → 钉入右侧钉板 → 点击卡片跳到第 4 页原图 → 一键返回第 5 页刚才读到的位置](./assets/demo-workflow.gif)

*悬停引用即可预览 → 一键钉入钉板 → 点击卡片跳去原页核对 → 一键返回刚才那一行（`Alt+←`）。*

## 界面一览

**一键左右双语对照翻译** — 原文与中文译文并排对照，完整保留插图、公式布局，译文段落中依然可以直接悬停或点击引用标签。

![左右双语对照阅读《Attention Is All You Need》第 3 页，完整保留 Figure 1 架构图与可交互引用标签](./assets/feature-bilingual.png)

**深色主题、论文索引与多浮窗放大对比** — 左侧按图、表、公式、术语和文献分类检索并查看正文回链；点击钉板中的任意插图可打开最多 6 个可拖拽缩放的放大浮窗，深色模式下支持一键切换「原色」查看。

![深色护眼三栏工作区：左侧论文索引、中央原色放大浮窗预览 Figure 2、右侧钉板](./assets/feature-workspace-dark.png)

**命令面板、高亮批注与暖纸护眼主题** — 按 `Ctrl/Cmd+K` 快速定位或钉住任意图表、公式、章节与文献（支持 `f2`、`[14]`、`:8`），支持浅色、暖纸与深色三种阅读主题。

![暖纸护眼主题下的正文高亮与命令面板检索章节、公式、图表和参考文献](./assets/feature-command-sepia.png)

## 主要功能

| 全屏阅读器（桌面、网页与扩展） | 使用方式 |
| --- | --- |
| 双通道引用识别 | 同时读取 PDF 原生内部链接，并在文本层中匹配引用。支持 [14] 等数字文献、作者–年份、上标，以及中英文的图、表和公式编号。 |
| 悬停预览与全文术语表 | 在引用处直接查看图表、公式和文献。遇到 MHA 等文内定义过的缩写或数学符号，悬停即可看释义，也可在左侧「论文索引 → 术语」中检索定义、查看正文回链并一键钉入钉板。 |
| 四向可收起钉板 | 多张图表可并排对照，钉板可拖至上、下、左、右任一侧，也可随时一键收起为窄边栏。点击钉住的图片会弹出按截图比例显示的放大浮窗，最多可同时打开 6 个：拖动标题栏可移动，拖动边缘或四角可调整大小，浮窗不遮挡正文，可以边看边读，按 `Esc` 关闭最前面的一个。单击卡片标题跳回原页，双击可重命名；一键清空钉板后可撤销。**当前页自动伴读（Auto-Sync）** 列出本页引用的跨页图表与公式。任意区域都可框选，裁切范围支持向上、向下扩展和一键还原。 |
| 钉板弹出到新窗口 | 在钉板顶栏点击「弹出到新窗口」，或在命令面板选择「弹出钉板」，钉板会移到独立小窗，可拖到副屏，主窗口留给正文。钉选、改名、排序、导出和跳回原页都与主窗口同步。需要浏览器支持 Document Picture-in-Picture（Chrome 或 Edge 116+）。 |
| 高亮与批注 | 选中文字即可用四种颜色高亮或添加批注。点击高亮可改色、编辑批注，或删除后撤销。缩放后高亮仍然对齐；可在论文索引的「批注」分类中检索，导出笔记时按页列出。 |
| 引用回链 | 在图表或文献卡片上查看识别到的正文引用。点击页码即可跳到对应的那一次提及，同一页的多处引用也可分别定位。 |
| 精读笔记 | 在钉板中选择「导出笔记」。复制 Markdown，或下载包含 `notes.md` 与 2.5 倍分辨率图像的 Obsidian ZIP。笔记保留钉选顺序、引用页、BibTeX 和术语表。 |
| 参考文献补全 | 离线即可复制 BibTeX。开启联网补全后，可查看 OpenAlex 或 Crossref 提供的期刊、被引次数、摘要及开放获取 PDF。 |
| 命令面板 | 输入 `f2`、`alg1`、`[14]` 或 `:8` 定位图表、算法、文献或页码。也可检索目录、术语和阅读设置。 |
| 阅读导航 | 按目录跳转、全文搜索、沿跳转历史返回或前进。阅读标尺支持逐行移动，提供浅色、暖纸和深色主题。 |
| 打开在线论文 | 在首页粘贴 arXiv 编号、OpenReview 链接或公开 PDF 链接。也可分享 `?arxiv=1706.03762`。 |
| 「解释这张图」（可选 AI） | 在图、表、公式预览，钉板卡片或划词工具条上点击「解释」。已配置的 AI 服务会结合图注、引用它的段落和相关术语作答，并列出来源页码。[发送内容说明](#隐私与本地优先架构) |
| 划词翻译与一键全文翻译 | 选中文字即可净化复制或划词翻译；顶栏支持一键开启**原位译文覆盖**或**左右双语对照**（自动避开插图、表格与独立公式，保留引用预览与钉板）。支持免配置公共通道、浏览器离线 AI、本地 Ollama 及 DeepSeek / 硅基流动 / OpenAI 自定义接口。使用公共通道前会先征得同意再发送文本。网页端没有单独设置时，可借用扩展里的翻译设置，密钥始终留在扩展内。「测试连接」可先确认服务商是否可用。 |
| 设置与快捷键 | 顶栏「设置」菜单集中了主题、界面语言、命令面板和快捷键列表。按 `?` 可查看全部快捷键，缩放按钮旁新增「适合宽度」。界面语言默认跟随浏览器，可在「设置」中切换中英文，选择会被记住。 |
| 本地阅读档案 | 「最近阅读」通过 IndexedDB 保存页码、缩放、滚动位置、钉板和高亮。裁切只保存坐标，重新打开论文时再生成预览。 |
| 阅读档案备份 | 「设置 → 导出阅读档案」把最近阅读、阅读位置、钉板、高亮批注和界面设置保存为 JSON 文件。不含 PDF 本身；网页端的 API 密钥只有勾选「包含 API 密钥」时才会写入。「导入阅读档案」逐条校验，跳过损坏的记录，同一篇论文保留较新的一条。 |
| 扫描版 PDF（OCR） | 没有文本层的页面会提示「启用 OCR」（浏览器中为「同意并识别」）。Tesseract 在本机识别中英文，从当前页附近开始，识别完成后引用、图表和术语照常可用。识别可以取消，也可以继续。 |
| 触屏与平板 | 长按引用约半秒即可预览，滑动、滚动或第二根手指会取消。屏幕宽度小于 768 px 时，钉板变为底部抽屉；双指缩放只缩放 PDF，并以手势中心为锚点。鼠标和键盘操作保持不变。 |
| 新手引导 | 第一次打开内置示例时，用三步带你完成悬停看图、钉住图表、跳到原页再返回。每一步都等你实际做完才继续。可在「设置 → 重新播放新手引导」中再看一遍。 |
| 长文档按需渲染 | 各页共用一个 `IntersectionObserver` 追踪可见区域。远离视口的页面释放画布缓冲区和文本层，并保留原有布局位置。 |

**伴读侧栏。** 在论文 HTML 或 PDF 旁切换**钉板、资产、目录、术语**四个页签。图、表、公式、算法、定理和章节都可以钉住。点击引用回链即可回到 HTML 原文的引用位置，或打开全屏阅读器中的对应 PDF 页。钉选内容可复制为 Markdown 或下载为 Obsidian ZIP。文献卡片支持离线 BibTeX 和可选的 OpenAlex/Crossref 联网补全。按 **Ctrl/Cmd+K** 可跳转、钉选、导出，或切换主题和语言。

**全屏 RefPin 阅读器。** 点击侧栏的**全屏精读**、学术页面浮标的 **↗**，或在页面和链接的右键菜单中选择**在 RefPin 全屏阅读器中打开**。在 PDF 翻译视图中也可从当前页进入精读。扩展内置的 `reader.html` 提供完整工作区，包括原生 PDF 加载、全文搜索、钉板和本地阅读档案。浅色、护眼和深色主题在扩展视图间同步，图像预览上的**原色**按钮可还原图表颜色。

在支持的论文页点击「在 RefPin 中精读」即可启用伴读。点击 × 在当前标签页隐藏浮标，按住 Shift 点击可在本站永久隐藏。**EN / 中文** 会同步切换侧栏、阅读器、PDF 翻译视图和页面浮层的界面语言。原生右键菜单跟随浏览器界面语言。

## 跨平台支持

| 使用方式 | 平台与浏览器 |
| --- | --- |
| 桌面阅读器 | Windows x64 使用 WebView2，Intel 与 Apple Silicon Mac 共用通用 DMG，使用 WKWebView。x86_64 Linux 提供 AppImage 和 Debian 软件包，在 Ubuntu 22.04 上构建，使用 WebKitGTK 4.1。 |
| 网页阅读器 | 适用于 iPad、安卓平板、Chromebook，以及桌面上的 Chrome、Edge、Firefox、Safari 等现代浏览器。 |
| 伴读扩展 | 适用于 Windows、macOS、Linux 上实现了 `chrome.sidePanel` 的 Chromium 浏览器。基础版本为 Chrome 114+ 或 Edge 114+。Brave、Arc、Vivaldi 的可用性取决于具体版本及侧边栏实现。 |

Chromium 114–115 可从浏览器的侧边栏手动打开浮页。通过右键菜单或钉选动作主动唤起侧栏，需要 Chrome 116 引入的接口。Safari 和 Firefox 用户可使用网页阅读器，扩展依赖 Chromium 侧边栏接口。[Chrome 侧边栏文档](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)

## 安装说明

### 桌面阅读器

桌面安装包未签名。打开前可将下载文件的 SHA-256 与该 Release 的 `SHA256SUMS.txt` 同名条目核对。

- **Windows** — 运行 NSIS `.exe` 或 `.msi`。如遇 SmartScreen 提示，选择「更多信息 → 仍要运行」。
- **macOS** — 打开通用 `.dmg`，将 RefPin 拖入「应用程序」。首次可右键点击 RefPin 并选择「打开」。若系统拦截，尝试打开一次后，在「系统设置 → 隐私与安全性」中选择「仍要打开」。
- **Linux** — 在下载目录执行 `chmod +x ./RefPin_*.AppImage` 后启动 AppImage。Debian 和 Ubuntu 用户也可安装 `.deb`。

### Chrome / Edge 浏览器扩展

适用于 **Windows、macOS、Linux**（Chrome 114+、Edge 114+、Brave、Arc、Vivaldi）：

1. 前往 [**GitHub Releases**](https://github.com/xxxpixel-x/RefPin/releases/latest) 下载 **`RefPin-Extension-v*.zip`**，并完整解压到一个不会误删的文件夹。
2. 双击压缩包里的 **`INSTALL-GUIDE.html`** 查看 3 步交互式图文向导（离线打开、自动适配 Windows / macOS / Linux 快捷键、不触发系统安全拦截，支持一键复制扩展页地址），**或直接按以下步骤安装**：
   - 打开 `chrome://extensions`（或 `edge://extensions`），开启**开发者模式**。
   - 直接把 **`RefPin-Extension`** 文件夹拖进浏览器扩展页窗口（或点击**加载已解压的扩展程序**选中它）。
3. 将 RefPin 图标固定到工具栏即可伴读任意论文。阅读电脑上的 `file://` 本地 PDF 时，请在扩展详情页开启**允许访问文件网址**（也可直接把 PDF 拖进侧边栏）。

| Release 压缩包 | 用途 |
| --- | --- |
| `RefPin-Extension-v*.zip` | 面向普通用户（Windows / macOS / Linux 通用），内含免编译插件目录 `RefPin-Extension/` 与离线中英双语 `INSTALL-GUIDE.html`。 |
| `RefPin-Store-Package-v*.zip` | 面向应用商店提审，`manifest.json` 位于根目录，可直接上传 Chrome Web Store 或 Microsoft Edge 外接程序商店。 |

## 开发者说明

使用 Node.js 22 或更高版本，在项目目录运行以下命令即可启动网页阅读器。

```sh
npm install
npm run dev
```

打开 Vite 输出的本机地址，拖入一份 PDF 即可阅读。也可以选择《Attention Is All You Need》，从第 4 页开始体验引用预览。另一份样张可用于体验中文双栏排版。[查看样本来源](./public/samples/NOTICE.md)

开发原生外壳还需稳定版 Rust（1.92 或更高版本）和对应平台的工具。Windows 需要 MSVC C++ 生成工具和 WebView2，macOS 需要 Xcode 命令行工具，Linux 需要 WebKitGTK 4.1 等开发包。[Tauri 2 官方前置条件](https://v2.tauri.app/start/prerequisites/)

| 命令 | 用途 |
| --- | --- |
| `npm run tauri dev` | 启动原生桌面窗口及 Vite 开发服务器。 |
| `npm run build:desktop` | 构建桌面前端到 `dist-desktop/`。首次构建会下载 OCR 模型并校验 SHA-256。 |
| `npm run tauri build` | 构建桌面前端并打包当前系统的应用。 |
| `npm run build` / `npm run build:ext` | 分别构建网页阅读器到 `dist/`、未打包扩展到 `dist-ext/`。 |
| `npm run pack:ext` | 在 `release/` 生成用户分发包和商店提审包两个 ZIP。 |
| `npm test` / `cargo check --manifest-path src-tauri/Cargo.toml` | 分别运行 Vitest 测试、检查原生外壳。 |
| `npm run version:check` / `npm run version:sync` | 以 `package.json` 为准，分别校验或同步扩展、Tauri 和 Cargo 的版本。 |
| `npm run eval:fetch` / `npm run eval` | 下载 `eval/corpus.json` 中列出的评测论文，再分别按原生链接、文本匹配和双通道统计引用识别的精确率、召回率和定位正确率。[评测说明](./eval/README.md) |

在 GitHub 仓库的 **Settings → Pages → Source** 中选择 **GitHub Actions**。推送到 `main` 后，工作流会构建并部署 `dist/`。静态文件、示例和离线缓存均可在 `/RefPin/` 等子路径下使用。

## 快捷键

| 按键 | 适用位置 | 操作 |
| --- | --- | --- |
| `Ctrl/Cmd+F` | 网页阅读器 | 搜索论文正文。 |
| `Ctrl/Cmd+K` | 全屏阅读器和伴读侧栏 | 打开或关闭命令面板。 |
| `↑/↓`、`Enter`、`Shift+Enter` | 命令面板 | 选择、执行或直接钉住图表或文献。 |
| `Alt+←/→` | 网页阅读器 | 沿跳转历史后退或前进。 |
| `R`、`Alt+↑/↓` | 网页阅读器 | 切换阅读标尺，或将标尺向上、向下移动一行。 |
| `S` | 网页阅读器 | 切换自由框选，拖出选区后松手即可钉住。 |
| `[` / `]` | 网页阅读器 | 展开或收起左侧论文索引 / 右侧钉板。 |
| `G` | 网页阅读器 | 打开论文索引并直达「术语」分类。 |
| `T` | 网页阅读器 | 开启或关闭整篇一键翻译。 |
| `Enter` | 网页阅读器页码输入框 | 跳至输入的页码。 |
| `Esc` | 网页阅读器 | 关闭预览或最前面的放大浮窗，或取消框选。 |
| `?` | 网页阅读器 | 显示全部快捷键。 |
| `Alt` + `S` | 已激活伴读的 HTML 论文页 | 在原页面开始框选。 |
| `Enter` / `Esc` | 扩展截图选区窗口 | 确认钉住 / 取消。 |

## 隐私与本地优先架构

安装后的桌面版和在本机运行的网页版都能离线阅读 PDF。PDF.js、工作线程、字体、字符映射和示例 PDF 随两端提供。解析、预览、术语抽取、回链和归档都在设备上完成。RefPin 没有论文上传服务或流量分析。

在桌面版打开在线论文，或请求翻译、AI 解释、文献补全时，Tauri 原生 HTTP 客户端直接访问所选服务，无需浏览器扩展代取。桌面版可访问 HTTPS 服务，以及 `localhost` 或 `127.0.0.1` 上的本机 HTTP 端点。服务配置和 API 密钥保存在应用自己的 WebView 本地存储中。

导出笔记和生成离线 BibTeX 均在设备内完成。联网补全默认关闭。开启后，阅读器会用 DOI 或文献标题（没有标题时使用引用文本）查询 OpenAlex 和 Crossref，并在本地保留最近 200 条结果。扩展内置阅读器使用主机权限直接读取所选 HTTP(S) PDF，访问本地文件网址需开启浏览器的文件访问权限。扩展中的《Attention Is All You Need》示例从 arXiv 加载，首次打开时定位到第 4 页。导出 HTML 图表包时可能需要从原站读取图片。网页端可借助扩展代取支持的学术站点 PDF，最大 40 MiB，也可由浏览器直接读取 PDF。若原站限制跨域，可下载后拖入，或自行指定代理并点击重试。在自托管的 HTTPS 阅读器上，可通过扩展右键菜单为当前标签页启用 PDF 代取。

桌面安装包内置中英文 OCR 模型（tessdata_fast，Apache-2.0），扫描版 PDF 首次识别即可离线进行。浏览器端首次使用会征得同意，从 jsDelivr 下载约 3.7 MB 模型，校验 SHA-256 后缓存供离线使用。自托管时可用 `VITE_OCR_MODEL_BASE_URL` 指定模型目录。识别过程在本机完成。

桌面版在应用自己的 IndexedDB 中最多保留 300 条阅读档案。本地 PDF 的档案记录文件路径，重开时直接读取原件，磁盘上只需保留一份论文。移动原件后，重新选择同一份文件即可恢复钉板和进度。

网页端最多保留 30 条阅读档案，并可缓存 5 份每份不超过 15 MiB 的本地 PDF。较大的文件或已被移出缓存的文件，下次重新选择同一份即可恢复钉板和进度。清除浏览器站点数据也会清除网页端的阅读档案。

翻译由你主动开启。网页端把选文及配置的认证信息发送至指定端点，选择本机 Ollama 可让请求留在设备上。扩展的选文翻译与整页翻译共用服务配置。免费模式无需密钥，点击翻译后才会发送待译文本。免费模式使用 Microsoft Edge、Google 翻译和 MyMemory 的非官方通道，可用性与请求额度会变化。需要稳定服务时，可选择**自定义 API** 并填写密钥；密钥留空会回退到免费通道。配置和密钥保存在当前浏览器配置文件中，网页阅读器没有单独设置时会沿用扩展的翻译设置，密钥始终留在扩展内。带密钥的设置只对官方阅读器和经右键菜单授权的标签页（包括本机开发服务器）开放，其他本机页面只能使用免费通道。

**解释这张图（可选 AI）。** 图表、公式的预览卡片和钉板卡片，以及划词工具条上都有「解释」按钮，复用翻译设置里的自定义 API 或本机 Ollama，浏览器内置 AI 就绪时也可直接使用；免配置公共通道不提供解释。发送内容只有图注或公式文本、最多三段引用它的正文和相关术语释义（划词时为选文、所在段落及前后各一段），PDF 和页面图片不会发出。使用非本机服务时，首次点击前会说明发送内容和目标地址并征得同意。结果流式显示、可随时停止，并标注依据页码；同一会话内重复点击不会重复请求。

| 扩展权限 | 用途 |
| --- | --- |
| `sidePanel`、`contextMenus` | 显示伴读侧栏，并在右键菜单中提供全屏精读、打开侧栏和框选操作。 |
| `tabs`、`activeTab` | 跟随当前论文、切换 PDF 译文视图，并在用户框选时截取可见标签页。 |
| `storage` | 保存本机配置与界面语言，并将待处理的钉选交给刚打开的侧栏。 |
| `<all_urls>` | 读取不同出版平台的论文页、获取关联 PDF 并访问所选翻译端点。内容脚本匹配 HTTP(S) 页面，本地文件访问由浏览器单独控制。 |

## 项目结构

```text
RefPin/
├── src/
│   ├── engine/       # 纯前端 PDF 解析、引用/术语/回链识别、WebP 裁切与 Vitest 回归测试
│   ├── components/   # 桌面、网页和扩展共用的阅读器 UI
│   ├── platform/     # 三端的请求、选择文件、打开文件和保存适配
│   ├── storage/      # 原生 IndexedDB 本地阅读档案与容量受控的 PDF 缓存
│   ├── services/     # 解耦翻译服务（网页端兼容 OpenAI/Ollama，扩展端独立适配）
│   ├── i18n/         # 共享零依赖中英双语词典与实时语言切换
│   ├── store/        # Zustand 全局阅读状态
│   └── extension/    # Chrome MV3 伴读扩展（manifest、_locales、background、content、sidepanel、pdfTranslate）
├── src-tauri/        # Tauri 2 原生外壳、插件、权限和安装包配置
├── scripts/          # 构建、扩展打包、OCR 模型准备和版本同步
└── .github/workflows/# CI、GitHub Pages 与扩展和桌面版的发布流程
```

## 路线图

- [x] **阶段 0 · 开源基建与引擎加固。** Vitest 回归测试、GitHub Actions CI、WebP 裁图、`AbortSignal` 取消、防脱附 PDF 指纹、加密/扫描 PDF 友好兜底，以及 Win/macOS/Linux 免编译 Release 自动打包。
- [x] **阶段 1 · 核心伴读与双语化。** 图表/文献双向引用回链、可选中文本层 + 净化复制 + 按需翻译、离屏 Canvas 与文本层内存回收、IndexedDB 本地档案与最近阅读、当前页自动伴读（Auto-Sync）、全文缩写/术语浮窗、Author-Year 与上标引用，以及网页端与扩展全量 **EN / 简体中文** 双语界面。
- [x] **阶段 2 · 主力日常阅读器。** `Algorithm` / `Theorem` / `Section` 识别、PDF 原生目录与 `Ctrl+F` 全文搜索、多步跳转历史栈（`Alt+←/→`）与视觉阅读标尺、深色 / 暖纸护眼模式，以及 PWA 文件关联。
- [x] **阶段 3 · 科研工作流与扩展集成。** Markdown 与 Obsidian 图文包、可选文献补全与 BibTeX、命令面板、学术页面浮标、arXiv 直开、GitHub Pages 部署工作流，以及 Chrome / Edge 商店提审包。
- [x] **阶段 4 · 桌面版与日常精读。** Windows、macOS、Linux 桌面应用（Tauri），可复现的引用识别评测，钉板弹出到新窗口，高亮与批注，多个放大浮窗，阅读档案导入导出，扫描版 PDF 本地 OCR，触屏与平板适配，「解释这张图」，新手引导，以及网页端借用扩展的翻译设置。

## 参与贡献

反馈引用漏识别时，请附上原文、页码、期望定位的位置，以及方便分享的样本。反馈扩展问题时，请注明浏览器版本及论文类型（HTML、在线 PDF 或本地文件）。新增界面文案时，请同步更新 `src/i18n/locales/` 中的两份词典，运行测试并构建三个阅读入口。欢迎提交 Pull Request。

## 许可证

RefPin 源代码采用 [MIT 许可证](./LICENSE)。示例论文及 PDF.js 资源各自保留原有权利声明。[示例文件说明](./public/samples/NOTICE.md)
