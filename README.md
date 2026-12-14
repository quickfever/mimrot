# Mimrot — WordPress Theme

**Mimrot** is a high-performance, developer-focused WordPress theme featuring a technical grid aesthetic, dark/light design system, a 3-column article layout, automated scroll-spy Table of Contents (desktop sticky + mobile/tablet collapsible), framed code blocks with one-click copy, Gutenberg block editor presets, and a built-in local Node.js preview server.

![Theme Screenshot](screenshot.png)

## ✨ Features

- **Ready for WordPress Upload**: Includes complete PHP 7.4+/8.x-safe WordPress templates (`index.php`, `single.php`, `page.php`, `header.php`, `footer.php`, `functions.php`, `comments.php`, `404.php`, `searchform.php`, sidebars, and `template-parts/`), valid `theme.json` (v2), and `style.css` theme headers.
- **Technical Grid Aesthetic & Dark/Light System**: Clean, high-contrast typography (`Space Grotesk`, `Inter`, `Fira Code`) with `#f6821f` accents, FOUC-free dark/light mode with synced sun/moon toggle, and WCAG-friendly dark-mode muted text contrast.
- **Featured Homepage & Archive Hierarchy**: Promotes the latest article into a full-width featured lead card with a `LATEST` badge, compact topic tags on every card, category filtering, full-text search, and clean pagination.
- **3-Column Article Layout**:
  - **Left Sidebar**: Top-aligned WordPress widget area with Explore Topics, Featured Reads, and Discuss Online fallbacks.
  - **Main Content**: Breadcrumbs, category pills, reading-time estimates, copy-URL button, framed code blocks with language headers and Copy buttons, styled tables, previous/next article navigation, and threaded reader comments.
  - **Right Sidebar**: Automated scroll-spy Table of Contents (`toc.js`) with a smooth sliding active indicator bar.
- **Reading Progress & Mobile Experience**: Subtle `2px` accent reading-progress bar anchored under the sticky header, collapsible "On This Page" TOC dropdown on viewports `<= 1200px`, and a slide-over mobile navigation drawer.
- **Command-K Search & Random Discovery**: Instant `Ctrl+K` / `⌘+K` search modal with `Esc` dismissal plus a smart `?random=1` shuffle button that avoids repeating the current post.
- **Collapsible & Linkable Section Headings (H2–H4)**: Lightweight, zero-dependency progressive enhancement (`inc/heading-fold.php`, `heading-fold.css`, `heading-fold.js`) on singular posts and pages with a thin left-gutter chevron and right-side copy-link icon on hover, nested folding, `#hash` auto-expansion, keyboard/ARIA accessibility, and print safety.
- **Interactive Preview & Clean Theme ZIP Export**: Includes a local Node.js preview server (`/`, `/demo/`) with a one-click `/download-wp-theme` endpoint that packages only the WordPress theme files into a clean `.zip`.

## 📁 Repository Structure

```text
mimrot/
├── style.css                  # Main WordPress theme stylesheet & metadata (v1.3.0)
├── theme.json                 # Block editor color & typography presets (version 2)
├── functions.php              # Theme setup, Customizer options, widgets & asset enqueuing
├── header.php                 # Site header, navigation, theme toggle & reading progress bar
├── footer.php                 # Site footer, search modal & mobile navigation drawer
├── index.php                  # Homepage, category archive & search listing
├── single.php                 # 3-column single post template
├── page.php                   # Standard page template with mobile/desktop TOC
├── sidebar-left.php           # Left sidebar widget area
├── sidebar-right.php          # Right sidebar Table of Contents & widgets
├── comments.php               # Threaded comments & responsive comment form
├── searchform.php             # Minimal embedded search bar template
├── 404.php                    # 404 error page template
├── screenshot.png             # WordPress theme preview graphic
├── template-parts/            # Modular card & single post templates
├── inc/
│   └── heading-fold.php       # Singular post/page collapsible & linkable heading loader
├── assets/
│   ├── css/
│   │   ├── editor-style.css   # Gutenberg block editor styles
│   │   └── heading-fold.css   # Zero-shift collapsible & linkable heading styles
│   └── js/
│       ├── heading-fold.js    # Vanilla JS recursive section folding & anchor copy
│       ├── main.js            # Theme toggle, search modal, code framing, progress bar & drawer
│       └── toc.js             # Desktop scroll-spy & mobile collapsible TOC engine
├── demo/                      # Standalone interactive HTML preview
└── server.js / views / data   # Optional local Node.js preview server (excluded from WP ZIP)
```

## 🚀 WordPress Installation

### Option A: Upload Directly from GitHub
1. Download this repository as a `.zip` file (`Code > Download ZIP`) — ensure `node_modules/` is not included if zipping locally.
2. In your WordPress admin dashboard, navigate to **Appearance > Themes > Add New > Upload Theme**.
3. Upload the `.zip` file and click **Install Now**, then **Activate**.

### Option B: Export a Clean WordPress-Only Theme ZIP
1. Run the local preview (`npm install && npm run dev`).
2. Open `http://localhost:3000/demo/` and click **Download WP Theme (.zip)** (or visit `/download-wp-theme`) to download `mimrot-wp-theme-v1.3.0.zip` containing only the pure WordPress theme files under `mimrot/`.
3. Upload `mimrot-wp-theme-v1.3.0.zip` in **Appearance > Themes > Add New > Upload Theme**.

## 💻 Local Preview (Optional)

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the live blog preview or `http://localhost:3000/demo/` for the interactive customizer preview.

---

## 📝 Changelog

### Version 1.3.0 *(December 14, 2026)*

#### 🧩 WordPress Upload & PHP 8.x Compatibility Fixes
- **Restored & Upgraded All WordPress PHP Templates**: Added complete WordPress template hierarchy (`index.php`, `single.php`, `page.php`, `header.php`, `footer.php`, `functions.php`, `comments.php`, `searchform.php`, `sidebar-left.php`, `sidebar-right.php`, `404.php`, and `template-parts/`) updated with all v1.3.0 features.
- **Fixed `theme.json` Schema**: Changed `"version": "2"` (string) to `"version": 2` (integer) to prevent WordPress `WP_Theme_JSON_Resolver` validation errors.
- **WordPress Theme Metadata & PHP 8 Safety**: Added `Requires at least: 6.0`, `Tested up to: 6.7`, and `Requires PHP: 7.4` in `style.css`; replaced `strip_tags()` with `wp_strip_all_tags()`, replaced hardcoded author avatars with native `get_avatar()`, guarded `wp_body_open()`, and added `/download-wp-theme` clean ZIP packaging.
- **Smart Random Article Redirect**: Updated `/?random=1` to avoid redirecting back to the currently viewed post.

#### 🎨 Design & Visual Polish
- **Featured Homepage Hierarchy**: Promoted the newest post to a full-width featured lead card (`post-card--featured`) with a `LATEST` badge, added clickable topic tags to every post card, and refined hover elevation and arrow transitions.
- **Left Sidebar Alignment**: Switched the sticky left sidebar from `space-between` to top-aligned vertical flow so the Discuss Online block stays evenly spaced on tall monitors.
- **Dark-Mode Legibility & Framed Code Blocks**: Brightened muted/secondary dark-mode text tokens (`#94949e` / `#b4b4bc`) and code surface contrast (`#0d0d11`), and wrapped `<pre>` blocks in a slim `.code-block-header` displaying the language label and Copy button without overlapping code lines.
- **Reading Progress Bar & Mobile/Tablet TOC**: Added a `2px` accent reading-progress indicator anchored beneath the sticky header on articles/pages and a collapsible `<details>` "On This Page" TOC dropdown for screens `<= 1200px`.

#### 🛠️ Bug Fixes & UX Enhancements
- **Scroll-Spy Accuracy (`toc.js`)**: Upgraded scroll tracking to handle bottom-of-page headings, click synchronization, duplicate heading slug deduplication, font-load recalculation, and window resizes.
- **Navigation, Search & Clipboard (`main.js`)**: Added a slide-over mobile navigation drawer, `Ctrl+K`/`⌘+K` and `Esc` keyboard shortcuts for search/overlays, synced sun/moon theme icons, and an iframe-safe clipboard fallback.
- **Interactive `/demo/` Fixes**: Removed `window.alert` dialogs, resolved sticky toolbar/header overlap, wired the missing search modal, and added live accent color, dot-grid, logo, and widget customizer controls.
- **CSS & Form Fixes**: Fixed desktop comment form Website field spanning, dark-mode `<select>` option readability, hidden toast `pointer-events`, focus-visible outlines, and mobile table horizontal scrolling.

---

### Version 1.2.3 *(September 7, 2026)*

#### 🎨 Customizer Footer Columns Controls
- **Editable Default Footer Links**: Added Customizer text and multiline textarea controls for Columns 1, 2, and 3 (`Footer Column Title` & `Footer Column Links`) in `Appearance > Customize > Mimrot Theme Options > Footer Options & Copyright`.
- **Easy Link Formatting**: Supports simple `Link Label | URL` line format so custom footer link columns are easily managed directly from the WordPress Customizer without editing template code.

#### 📰 Google News Preferred Source Button
- **Homepage Sidebar Button**: Added a clean "Add as preferred source on Google" button below the Subscribe form in the right sidebar (`index.php`).
- **Customizer URL & Toggle**: Added Customizer controls for `Google News Preferred Source URL` and a toggle checkbox to enable/disable the button.

---

### Version 1.2.2 *(August 22, 2026)*

#### 💻 Code & Table Formatting Engine
- **Enhanced Code Blocks**: Added dark slate theme styling (`pre`, `.wp-block-code`), custom dark scrollbars (`pre::-webkit-scrollbar`), line height adjustments (`1.68`), and tab-size configuration.
- **Inline Code & Keycaps**: Formatted `code` with subtle surface background and border, and styled keyboard keycap shortcuts (`kbd`) with shadow and bottom border.
- **Syntax Highlighting Tokens**: Added syntax token color rules (`.token.keyword`, `.token.string`, `.token.comment`, `.token.function`, `.token.operator`, `.token.number`, etc.) compatible with PrismJS and HighlightJS.
- **Table Formatting System**: Styled tables (`table`, `.wp-block-table`) with rounded corners, monospace uppercase headers (`th`), padded cells (`td`), row hover states (`tr:hover td`), and striped variations.
- **Gutenberg Editor Sync**: Updated `editor-style.css` so block editor preview matches front-end code and table formatting.

#### 📑 Article Typography & Media Spacing
- **Image & Media Gap Fix**: Added explicit top (`1.5em`) and bottom (`1.8em` / `2.2em`) margins for `.entry-content img`, `figure`, `.wp-block-image`, `.wp-block-embed`, and gallery blocks to eliminate 0-gap collisions.
- **Image Captions**: Added monospace image caption styling (`figcaption`, `.wp-element-caption`) with muted text color and centered alignment.
- **Article Link Styling**: Styled `.entry-content a` to inherit text color by default with a subtle 4px offset underline, which smoothly disappears on hover while shifting to brand accent orange.
- **Editorial Lead Paragraph**: Formatted the first paragraph of articles (`.entry-content > p:first-of-type`) with elevated font size (`1.08rem`) and line height (`1.72`).

#### 🎨 Custom Text Selection & Clean Architecture
- **Site-Wide Text Highlight**: Added custom `::selection` and `::-moz-selection` highlight styling (`#cfffdd` background with `#000000` text).
- **Template Code Cleanup**: Consolidated inline template styles into Section 11 of `style.css`.

---

### Version 1.2.1 *(August 18, 2026)*

- **Theme Rename**: Official theme name updated to **Mimrot** across all theme files, text domains, and Customizer options.
- **Minimal Search Bar**: Integrated embedded SVG search bar template and Command-K style search modal.
- **Sidebar Search Widget Fix**: Formatted search widgets to fit 100% inside left and right sidebars cleanly.
- **List Spacing Optimization**: Removed trailing bottom margins on list items (`li:last-child`) and widget lists.
- **Mobile Header Optimization**: Optimized sticky mobile header bar to a sleek 60px height.

---

### Version 1.2.0 *(August 18, 2026)*

#### 🎨 Customizer Options & Layout Controls
- **Dynamic Sidebar Width Controls**: Added numerical controls for Left Sidebar (180px–360px), Right Sidebar (200px–400px), and Main Article Content Max-Width (600px–1100px).
- **Sidebar Visibility & Branding**: Added sidebar visibility toggles, brand accent color picker (`#f6821f`), technical dot grid toggle, and mobile header CTA visibility toggle.

#### 🎲 Header & Navigation
- **Random Post Button**: Added a minimal "Random" shuffle button beside the site logo (`/?random=1`).
- **Hover Submenu Dropdowns**: Refactored navigation dropdowns with a zero-gap `::before` hover bridge.

#### 💬 Comments Section Overhaul
- **Minimal Comment Cards**: Formatted comments into clean cards with rounded avatars, monospace date stamps, hover borders, nested reply threading, and a responsive 2-column comment form.

#### 📑 Typography & Layout Refinements
- **Compact Table of Contents**: Reduced TOC font sizes (`0.78rem`) and list item gaps for a sleeker sidebar layout.
- **Ultra-Minimal Pagination**: Redesigned archive pagination into compact `32px` monospace ghost buttons with accent active highlights.

---

### Version 1.1.0 *(August 10, 2026)*

- **Automated Table of Contents**: Integrated JavaScript scroll-spy (`toc.js`) with an animated indicator bar tracking active `h2` and `h3` headings.
- **Block Editor Integration**: Added `theme.json` color/typography presets and `editor-style.css` matching front-end styles.
- **3-Column Grid**: Established sticky left widget sidebar, main reading column, and sticky right TOC column.
- **Light/Dark Mode**: Built dark mode design system with inline FOUC prevention script and smooth switcher toggle.

---

### Version 1.0.0 *(August 1, 2026)*

- **Initial Release**: Launched developer-focused technical grid theme with custom logo support, responsive navigation, and modular template structure.

---

## 📄 License

Distributed under the GNU General Public License v2 or later. See `style.css` for full header terms.
