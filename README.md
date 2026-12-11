# RefPin · v0.6.0

**Keep the figure beside the paragraph that cites it.** RefPin is a local-first academic PDF reader for the desktop and web, with a Chromium extension for reading alongside a paper’s original page. Hover over a citation for a preview, or pin several figures while you follow the argument.

English | [简体中文](./README.zh-CN.md)

[![Latest Release](https://img.shields.io/github/v/release/xxxpixel-x/RefPin?color=D97706&label=Release)](https://github.com/xxxpixel-x/RefPin/releases/latest)
[![CI](https://github.com/xxxpixel-x/RefPin/actions/workflows/ci.yml/badge.svg)](https://github.com/xxxpixel-x/RefPin/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/License-MIT-1C1917)](./LICENSE)
![Local-First](https://img.shields.io/badge/Local--First-offline_core-D97706)
![Platforms](https://img.shields.io/badge/Platforms-Windows%20%7C%20macOS%20%7C%20Linux-78716C)
![Chrome MV3](https://img.shields.io/badge/Chrome-MV3-78716C)

[**Try the web reader online →**](https://xxxpixel-x.github.io/RefPin/) *(no install — opens with Attention Is All You Need)* · [**Download desktop & extension**](https://github.com/xxxpixel-x/RefPin/releases/latest)

![RefPin reading Attention Is All You Need: hovering Figure 2 on page 5 previews page 4 in place while Table 1 and Figure 1 stay pinned in the side dock with citation backlinks](./assets/hero-en.png)

*Hover `Figure 2` while reading page 5 to preview it in place, keep `Table 1` (p. 6) and `Figure 1` (p. 3) pinned beside the text with citation backlinks, and let current-page Auto-Sync surface cross-page figures automatically.*

## Quick start

| How you read | Get started |
| --- | --- |
| **Desktop** · Local PDFs on Windows, macOS or Linux | Choose a release with desktop installers and download the package for your system. [Desktop downloads](https://github.com/xxxpixel-x/RefPin/releases) |
| **Online** · iPad, other tablets or Chromebook | Open the reader in your browser and choose a PDF or one of the bundled samples. [Open the web reader](https://xxxpixel-x.github.io/RefPin/) |
| **Browser extension** · A companion beside the paper in Chrome or Edge | Extract `RefPin-Extension-v*.zip` and open the offline `INSTALL-GUIDE.html` inside. [Download the extension](https://github.com/xxxpixel-x/RefPin/releases/latest) |

## Why RefPin?

A paragraph mentions Fig. 2, compares it with Table 1, and applies Eq. (3). By the time you find all three, you’ve lost your place. The same thing happens with [14], (Vaswani et al., 2017), or an acronym defined ten pages earlier. RefPin brings the cited material to the passage. When you do follow a link, a return button takes you back to the line you were reading.

![Workflow demo: hover a citation to preview Figure 2, pin it to the dock, click to jump to page 4, and return to the exact line on page 5](./assets/demo-workflow.gif)

*Hover a citation to preview → pin it to the dock → click to jump to its source page → return to the exact line with one click (`Alt+←`).*

## Feature highlights

**One-click side-by-side bilingual translation** — Read the original paper and its translation side by side while preserving figures, equations, and interactive citation chips.

![Side-by-side bilingual reading of Attention Is All You Need page 3 with Figure 1 preserved and clickable citation chips](./assets/feature-bilingual.png)

**Dark theme, paper index & floating enlarged figures** — Browse all figures, tables, equations, glossary terms, and references with mention backlinks; click any pinned figure to open up to six draggable, resizable floating windows with **Original color** support.

![Dark theme three-pane workspace showing Paper Index, floating enlarged Figure 2 in original color, and the Pin Dock](./assets/feature-workspace-dark.png)

**Command palette, highlights & sepia eye-care theme** — Press `Ctrl/Cmd+K` to jump to or pin any figure, table, equation, section, or reference (`f2`, `[14]`, `:8`), and highlight passages in light, sepia, or dark themes.

![Sepia theme showing text highlight and the Command Palette filtering sections, equations, figures, tables, and references](./assets/feature-command-sepia.png)

## Key features

| In the full reader (desktop, web or extension) | What you can do |
| --- | --- |
| Dual-path citation recognition | Follow native PDF links and detect citations in the text layer. Patterns cover numeric references such as [14], author–year citations, superscripts, and English and Chinese figure, table, and equation labels. |
| Hover Peek and glossary | Preview a figure, table, equation, or reference without turning the page. Hover over defined acronyms/symbols or filter **Paper index → Glossary** with mention backlinks and one-click pinning to the dock. |
| Four-way collapsible pin dock | Compare several figures at once, drag the dock to any edge, or collapse it into a compact edge rail whenever you want full reading width. Click a pinned image to enlarge it in a floating window sized to the crop. Open up to six at once, drag them by the title bar and resize them from any edge or corner while you keep reading. `Esc` closes the front one. Current-page **Auto-Sync** suggests cross-page assets cited on that page. Click a card title to jump back to its page, double-click to rename it, and clear all pins with one-click undo. |
| Pop-out pin dock | Choose **Open in new window** in the dock header, or **Pop out pin dock** in the command palette, to move the dock into its own window and drag it to a second screen while the paper fills the main window. Pins, renaming, ordering, export and jump-back stay in sync. Requires Document Picture-in-Picture (Chrome or Edge 116+). |
| Highlights and annotations | Select text to highlight it in one of four colors or attach an annotation. Click a highlight to change its color, edit the note, or delete it with undo. Highlights stay aligned at any zoom, can be searched under **Annotations** in the paper index, and are listed by page in exported notes. |
| Citation backlinks | A card lists detected mentions in the text. Select a page chip to jump to the exact occurrence, including multiple mentions on the same page. |
| Study notes | Choose **Export Notes** in the dock. Copy Markdown or download an Obsidian ZIP with `notes.md` and 2.5× crops. Both formats preserve pin order, citation pages, BibTeX and glossary entries. |
| Reference metadata | Copy BibTeX offline. Enable enrichment to see the venue, citation count, abstract and open-access PDF when available from OpenAlex or Crossref. |
| Command palette | Enter `f2`, `alg1`, `[14]` or `:8` to find a figure, algorithm, reference or page. Search outline headings, glossary terms and reader actions in the same field. |
| Reading navigation | Follow the outline, search text, retrace jumps and step through lines with the reading ruler. Choose a light, sepia or dark theme. |
| Online papers | Paste an arXiv ID, OpenReview link or public PDF URL on the home screen, or share a reader link such as `?arxiv=1706.03762`. |
| Explain this figure (optional AI) | Select **Explain** on a figure, table or equation preview, a pinned card or a text selection. The configured AI service answers from the caption, the passages that cite it and matching glossary terms, and lists its source pages. [What is sent](#privacy-and-local-first-architecture) |
| Selection & one-click translation | Clean Copy repairs line breaks and split words. Translate selections on demand, or toggle one-click **in-place** / **side-by-side bilingual** full-paper translation (preserving figures, equations, citation previews, and the pin dock) via zero-config free channels, local Ollama, or OpenAI-compatible APIs. The free public channel asks before sending any text. Without its own settings, the web reader can translate with the extension’s settings while the key stays in the extension. **Test connection** checks a provider before you rely on it. |
| Settings and shortcuts | The top-bar **Settings** menu holds the theme, interface language, command palette and shortcut list. Press `?` for the shortcut sheet, or use **Fit width** next to the zoom controls. The interface follows your browser language. Switch between English and 中文 in Settings and RefPin remembers your choice. |
| Local reading archive | Recent papers remembers your page, zoom, scroll position, pins and highlights in IndexedDB. Crops are stored as coordinates and regenerated when the paper reopens. |
| Archive backup | **Settings → Export reading archive** saves recent papers, reading positions, pins, highlights, annotations and reader preferences as a JSON file. PDFs are not included, and the web reader’s API key is written only if you check **Include API key**. **Import reading archive** checks each record, skips damaged ones and keeps the newer record for the same paper. |
| Scanned PDFs (OCR) | Pages without a text layer show **Enable OCR** (**Agree and recognize** in a browser). Tesseract recognizes Chinese and English on your device, starting near the current page, and citations, figures and glossary terms are detected as usual. Recognition can be cancelled and resumed. |
| Touch screens and tablets | Long-press a citation for about half a second to preview it. Scrolling, swiping or a second finger cancels the press. Below 768 px the pin dock becomes a bottom drawer, and pinch zoom scales only the PDF around your fingers. Mouse and keyboard behavior is unchanged. |
| First-run guide | The first time you open a bundled sample, three steps show you how to preview a figure, pin it, and jump to its page and back. Each step waits for you to do it. Replay it from **Settings → Replay the guided tour**. |
| Long-document rendering | A shared `IntersectionObserver` tracks nearby pages. Off-screen pages release their canvas buffers and text layers while retaining their place in the layout. |

**Companion Side Panel.** Keep the publisher’s HTML or PDF open and switch between **Pins**, **Assets**, **Outline**, and **Glossary**. Pin figures, tables, equations, algorithms, theorems, and sections. Citation backlinks return to the mention in HTML or open its PDF page in the Full Reader. Export pins as Markdown or an Obsidian ZIP. Reference cards offer offline BibTeX and optional OpenAlex/Crossref enrichment. Press **Ctrl/Cmd+K** to jump, pin, export, or switch themes and languages.

**Full-screen RefPin Reader.** Select **Full Reader** in the panel, the academic badge’s **↗**, or **Open in RefPin Full Reader** in the page or link context menu. PDF Translate also opens the current page in the Reader. The extension includes the entire workspace in `reader.html`, with native PDF loading, search, the pin dock, and a local reading archive. Light, sepia, and dark themes sync across extension views. Choose **Original color** on a preview to inspect a figure’s original colors.

On supported paper pages, **Read in RefPin** activates the companion. Dismiss the badge for the tab with ×, or Shift-click × to mute the site. The **EN / 中文** setting applies to the panel, Reader, PDF Translate and on-page controls. Native context menus follow the browser language.

## Cross-platform support

| Surface | Platforms and browsers |
| --- | --- |
| Desktop reader | Windows x64 (WebView2), Intel and Apple Silicon Macs (universal DMG, WKWebView), and x86_64 Linux (AppImage or Debian package, WebKitGTK 4.1). Linux packages are built on Ubuntu 22.04. |
| Web reader | iPad, Android tablets and Chromebooks, and modern desktop browsers including Chrome, Edge, Firefox and Safari. |
| Companion extension | Windows, macOS, and Linux with a Chromium-based browser that implements `chrome.sidePanel`. The baseline is Chrome 114+ or Edge 114+. Brave, Arc, and Vivaldi support depends on the browser release and its side-panel implementation. |

On Chromium 114–115, open RefPin from the browser’s side panel. Opening it programmatically from a context menu or a pin action uses an API introduced in Chrome 116. On Safari and Firefox, use the web reader. The extension requires the Chromium side-panel API. [Chrome side panel documentation](https://developer.chrome.com/docs/extensions/reference/api/sidePanel)

## Installation

### Desktop reader

Desktop installers are unsigned. Compare the downloaded file’s SHA-256 with its entry in the release’s `SHA256SUMS.txt`.

- **Windows** — Run the NSIS `.exe` or the `.msi`. If SmartScreen appears, choose **More info → Run anyway**.
- **macOS** — Open the universal `.dmg` and drag RefPin into Applications. On first launch, right-click RefPin and choose **Open**. If macOS blocks it, try opening it once, then choose **System Settings → Privacy & Security → Open Anyway**.
- **Linux** — In the download directory, run `chmod +x ./RefPin_*.AppImage`, then launch the AppImage. Debian and Ubuntu users can also install the `.deb`.

### Chrome / Edge extension

Works on **Windows, macOS, and Linux** (Chrome 114+, Edge 114+, Brave, Arc, Vivaldi):

1. Download **`RefPin-Extension-v*.zip`** from [**GitHub Releases**](https://github.com/xxxpixel-x/RefPin/releases/latest) and extract it to a permanent folder.
2. Double-click **`INSTALL-GUIDE.html`** inside for the interactive 3-step visual guide (works offline, auto-detects Windows/macOS/Linux shortcuts, no OS security warnings), **or**:
   - Open `chrome://extensions` (or `edge://extensions`) and enable **Developer mode**.
   - Drag the **`RefPin-Extension/`** folder directly onto the Extensions page (or click **Load unpacked** and select it).
3. Pin the RefPin icon to your toolbar and open any paper. For local `file://` PDFs, enable **Allow access to file URLs** in the extension’s details (or drop a PDF straight into the side panel).

| Release archive | Audience |
| --- | --- |
| `RefPin-Extension-v*.zip` | End users on Windows, macOS, and Linux — includes the ready-to-load `RefPin-Extension/` folder and offline bilingual `INSTALL-GUIDE.html`. |
| `RefPin-Store-Package-v*.zip` | Store packaging — clean MV3 archive with `manifest.json` at the root for Chrome Web Store and Microsoft Edge Add-ons submission. |

## Developer setup

Use Node.js 22 or later. To start the web reader from the project directory, run

```sh
npm install
npm run dev
```

Open the local address printed by Vite. Drop a PDF or choose **Attention Is All You Need** to start on page 4. The second sample exercises Chinese two-column typesetting. Sample credits are in the [sample notice](./public/samples/NOTICE.md).

For the native shell, install stable Rust (1.92 or newer) and the tools for your OS. Windows uses MSVC C++ Build Tools and WebView2, macOS uses Xcode Command Line Tools, and Linux needs the WebKitGTK 4.1 development packages. [Tauri 2 prerequisites](https://v2.tauri.app/start/prerequisites/)

| Command | Result |
| --- | --- |
| `npm run tauri dev` | Start the desktop reader with its native shell and Vite dev server. |
| `npm run build:desktop` | Build the desktop frontend into `dist-desktop/`. A cold build downloads and SHA-256-checks the OCR models. |
| `npm run tauri build` | Build the desktop frontend and bundle the app for the host OS. |
| `npm run build` / `npm run build:ext` | Build the web reader into `dist/` or the unpacked extension into `dist-ext/`. |
| `npm run pack:ext` | Create the end-user and store-submission ZIPs in `release/`. |
| `npm test` / `cargo check --manifest-path src-tauri/Cargo.toml` | Run the Vitest suites or type-check the native shell. |
| `npm run version:check` / `npm run version:sync` | Check the extension, Tauri and Cargo versions against `package.json`, or update them to match. |
| `npm run eval:fetch` / `npm run eval` | Download the evaluation papers listed in `eval/corpus.json`, then report citation-detection precision, recall and target accuracy for native links, text matching and both. [Evaluation guide](./eval/README.md) |

For GitHub Pages, select **GitHub Actions** under **Settings → Pages → Source**. A push to `main` builds and deploys `dist/`. The bundled samples, fonts and offline cache resolve under the deployment path.

## Keyboard shortcuts

| Key | Where | Action |
| --- | --- | --- |
| `Ctrl/Cmd+F` | Web reader | Find text in the paper. |
| `Ctrl/Cmd+K` | Full Reader and Side Panel | Open or close the command palette. |
| `↑/↓`, `Enter`, `Shift+Enter` | Command palette | Select a result, execute it, or pin an asset or reference in place. |
| `Alt+←/→` | Web reader | Move backward or forward through jump history. |
| `R`, `Alt+↑/↓` | Web reader | Toggle the reading ruler or move it up or down a line. |
| `S` | Web reader | Toggle free-snip mode. Drag and release to pin the selection. |
| `[` / `]` | Web reader | Open or close the paper index / collapse or expand the pin dock. |
| `G` | Web reader | Open the paper index directly on the Glossary filter. |
| `T` | Web reader | Toggle one-click full-paper translation. |
| `Enter` | Web reader page field | Jump to the entered page. |
| `Esc` | Web reader | Close a preview or the front enlarged window, or cancel snipping. |
| `?` | Web reader | Show all keyboard shortcuts. |
| `Alt` + `S` | Activated HTML paper page | Start a snip on the page. |
| `Enter` / `Esc` | Extension screenshot dialog | Pin the selected region / cancel. |

## Privacy and local-first architecture

The installed desktop reader and the locally served web reader can read PDFs offline. PDF.js, its worker, fonts, character maps and sample PDFs ship with both. Parsing, previews, glossary extraction, backlinks and archiving run on your device. RefPin has no paper upload service or analytics.

When you open an online paper or request translation, an AI explanation or reference enrichment, the desktop reader contacts the selected service through Tauri’s native HTTP client, independently of the browser extension. It can reach HTTPS services and local HTTP endpoints on `localhost` or `127.0.0.1`. Desktop provider settings and API keys are stored in the app’s own WebView local storage.

Note export and offline BibTeX generation run on your device. Reference enrichment is off by default. Enabling it sends the DOI or title (citation text when the title is missing) to OpenAlex and Crossref and caches up to 200 matches locally. The embedded Reader fetches the selected HTTP(S) PDF directly with extension host permissions. Local file URLs use the browser’s file-access setting. In the extension, the Attention sample loads from arXiv and opens on page 4. When exporting HTML figures, the ZIP may retrieve their source images. The hosted web reader can use the extension bridge for supported academic hosts up to 40 MiB, or fetch a PDF directly. If the publisher blocks access, download and drop the file or explicitly retry with your own proxy. On a self-hosted HTTPS reader, use the extension’s context menu to allow academic PDF downloads in that tab.

For scanned PDFs, the desktop installer includes the Chinese and English OCR models (tessdata_fast, Apache-2.0), so even the first recognition can run offline. In a browser, the first use asks for consent to download about 3.7 MB from jsDelivr, verifies the models’ SHA-256 and caches them for offline use. Set `VITE_OCR_MODEL_BASE_URL` to self-host them. Recognition runs on your device.

The desktop archive holds up to 300 reading records in the app’s own IndexedDB. For a local PDF it stores the file path and reopens the original, keeping a single copy of the paper. If you move the file, select it again to restore your pins and reading position.

The web archive keeps up to 30 reading records and caches up to five local PDFs of 15 MiB or less each. Larger or evicted files can be reselected to restore their pins and position. Clearing browser site data clears the web archive.

Translation is opt-in. In the web reader, only the selection and configured credentials go to your chosen endpoint. An Ollama endpoint on localhost keeps the request on your device. In the extension, selection translation and page translation share provider settings. Free mode works without a key and sends the requested text when you select Translate. The free channel uses unofficial Microsoft Edge, Google Translate, and MyMemory endpoints on a best-effort basis. Limits and availability vary. Choose **Custom API** and supply a key to use your own provider. Leaving its key empty falls back to the free channel. Settings and keys are stored in this browser profile. Without its own settings, the web reader uses the extension translation settings, and the key stays inside the extension. Settings with a key are available only to the official reader and to tabs allowed from the context menu, including a local dev server. Other local pages can use only the free channel.

**Explain this figure (optional AI).** Figure, table and equation previews, pinned cards and the selection toolbar offer **Explain**. It reuses the translation settings (custom API or local Ollama), or the browser’s built-in AI when it is ready. The free public channel does not provide explanations. RefPin sends only the caption or equation text, up to three passages that cite it and matching term definitions (for a selection: the selected text, its paragraph and the paragraphs before and after). The PDF and page images never leave the device. Before the first request to a non-local service, RefPin shows what it will send and where, and asks for consent. Answers stream in, can be stopped, list their source pages, and are reused for the rest of the session.

| Extension permission | Purpose |
| --- | --- |
| `sidePanel`, `contextMenus` | Display the companion and offer Full Reader, panel, and snipping actions. |
| `tabs`, `activeTab` | Follow the active paper, switch the PDF translation view, and capture the visible tab for a requested snip. |
| `storage` | Keep local settings and the interface language, and pass a pending pin to a newly opened panel. |
| `<all_urls>` | Read paper pages across publishers, fetch linked PDFs, and reach the selected translation endpoint. The content script runs on HTTP(S) pages. Local PDF file access has its own browser switch. |

## Project structure

```text
RefPin/
├── src/
│   ├── engine/       # Pure-frontend PDF parsing, citation/glossary/backlink detection, WebP cropping, Vitest suites
│   ├── components/   # Reader UI shared by desktop, web and extension
│   ├── platform/     # Runtime adapters for requests, file selection, opening and saving
│   ├── storage/      # Native IndexedDB local reading archive & bounded PDF blob cache
│   ├── services/     # Decoupled translation service (Web OpenAI-compatible/Ollama + Extension adapters)
│   ├── i18n/         # Shared zero-dependency EN / ZH-CN catalogs and reactive language toggle
│   ├── store/        # Zustand reader state
│   └── extension/    # Chrome MV3 companion (manifest, _locales, background, content, sidepanel, pdfTranslate)
├── src-tauri/        # Tauri 2 shell, native plugins, permissions and installer configuration
├── scripts/          # Builds, extension packaging, OCR model preparation and version sync
└── .github/workflows/# CI, GitHub Pages and extension + desktop releases
```

## Roadmap

- [x] **Phase 0 · Foundations & reliability.** Vitest regression suite, GitHub Actions CI, WebP cropping, `AbortSignal` cancellation, pre-transfer PDF fingerprinting, encrypted/scanned PDF handling, and cross-platform Release packaging.
- [x] **Phase 1 · Context-preserving companion.** Bidirectional citation backlinks, selectable `TextLayer` + Clean Copy + opt-in translation, off-screen canvas/textLayer memory release, IndexedDB local archive & Recent Papers, current-page Auto-Sync, full-paper acronym/symbol glossary, Author-Year & superscript citations, and global **EN / 简体中文** web + extension UI.
- [x] **Phase 2 · Daily-driver reader.** `Algorithm` / `Theorem` / `Section` detection, PDF Outline & `Ctrl+F` search, multi-step jump history (`Alt+←/→`) & reading ruler, Dark / Sepia eye-care themes, and PWA `file_handlers`.
- [x] **Phase 3 · Research workflow and extension integration.** Markdown and Obsidian study packs, opt-in reference enrichment and BibTeX, the command palette, academic badges, direct arXiv opening, GitHub Pages deployment workflow, and Chrome / Edge submission packages.
- [x] **Phase 4 · Desktop reader and daily reading.** Tauri desktop app for Windows, macOS and Linux, reproducible citation-detection evaluation, pop-out pin dock, highlights and annotations, several enlarged windows at once, reading archive backup, on-device OCR for scanned PDFs, touch and tablet support, AI explanations, a first-run guide, and translation settings shared from the extension.

## Contributing

For a missed citation, include its exact text, page number, expected target, and a shareable sample if possible. For an extension issue, include the browser version and whether the paper is HTML, a remote PDF, or a local file. When adding interface text, update both catalogs in `src/i18n/locales/`, run the tests and build all three readers. Pull requests are welcome.

## License

RefPin’s source code is released under the [MIT License](./LICENSE). The bundled documents and PDF.js resources retain their respective notices. [Sample attribution](./public/samples/NOTICE.md)
