# Mimrot

**Mimrot** is a high-performance, developer-focused technical blog and publishing theme featuring a technical grid aesthetic, dark/light design system, a 3-column article layout, automated scroll-spy Table of Contents (desktop sticky + mobile/tablet collapsible), framed code blocks with one-click copy, and an interactive theme preview—now powered by Node.js, Express, and EJS.

![Theme Screenshot](screenshot.png)

## ✨ Features

- **Technical Grid Aesthetic & Dark/Light System**: Clean, high-contrast typography (`Space Grotesk`, `Inter`, `Fira Code`) with `#f6821f` accents, FOUC-free dark/light mode with synced sun/moon toggle, and WCAG-friendly dark-mode muted text contrast.
- **Featured Homepage & Archive Hierarchy**: Promotes the latest article into a full-width featured lead card with a `LATEST` badge, compact topic tags on every card, category filtering, full-text search, and query-preserving pagination.
- **3-Column Article Layout**:
  - **Left Sidebar**: Top-aligned Explore Topics, Featured Reads, and Discuss Online widgets.
  - **Main Content**: Breadcrumbs, category pills, reading-time estimates, copy-URL button, framed code blocks with language headers and Copy buttons, styled tables, previous/next article navigation, and threaded reader comments.
  - **Right Sidebar**: Automated scroll-spy Table of Contents (`toc.js`) with a smooth sliding active indicator bar.
- **Reading Progress & Mobile Experience**: Subtle `2px` accent reading-progress bar anchored under the sticky header, collapsible "On This Page" TOC dropdown on viewports `<= 1200px`, and a slide-over mobile navigation drawer.
- **Command-K Search & Random Discovery**: Instant `Ctrl+K` / `⌘+K` search modal with `Esc` dismissal plus a smart `?random=1` shuffle button that avoids repeating the current post.
- **Interactive Preview (`/demo/`)**: Built-in live customizer toolbar with accent color picker, dot-grid toggle, logo switcher, widget toggles, and Single/Archive view switcher.
- **Hardened Node.js Server**: Express + EJS server with iframe-safe security headers, bounded payloads and in-memory stores, sanitized URLs/inputs, custom SVG favicon, and `/api/health` readiness endpoint.

## 📁 Repository Structure

```text
mimrot/
├── server.js                  # Express server, routes, security headers & error handling
├── package.json               # Node.js scripts & dependencies (Express, EJS)
├── style.css                  # Main theme stylesheet & design tokens (v1.3.0)
├── theme.json                 # Design palette & typography presets
├── screenshot.png             # Theme preview graphic
├── data/
│   └── content.js             # In-memory posts, categories, pages & comments store
├── views/
│   ├── index.ejs              # Homepage, category archive & search listing
│   ├── single.ejs             # 3-column single post template
│   ├── page.ejs               # Standard page template
│   ├── 404.ejs                # 404 error page template
│   └── partials/              # Modular header, footer, sidebars, cards, search & comments
├── assets/
│   ├── css/editor-style.css   # Block editor typography & formatting styles
│   └── js/
│       ├── main.js            # Theme toggle, search modal, code framing, progress bar & drawer
│       └── toc.js             # Desktop scroll-spy & mobile collapsible TOC engine
└── demo/
    └── index.html             # Standalone interactive theme customizer preview
```

## 🚀 Quick Start

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd mimrot
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (binds to `0.0.0.0:3000`):
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

### Key Routes

- `/` — Blog homepage (supports `?s=<query>`, `?category=<slug>`, `?page=<n>`, and `?random=1`)
- `/post/:slug` — Single article view with scroll-spy TOC and threaded comments
- `/category/:slug` — Topic-filtered archive
- `/page/:slug` — Standard pages (`about`, `resources`, `pricing`, `privacy`, `terms`)
- `/demo/` — Interactive theme customizer preview
- `/api/health` — Server health check JSON endpoint

---

## 📝 Changelog

### Version 1.3.0 *(December 14, 2026)*

#### ⚡ Node.js Express + EJS Runtime Migration
- **Full Express + EJS Server**: Migrated PHP templates to modular EJS views (`views/` & `views/partials/`) backed by `server.js` and an in-memory content/comments/subscribers store (`data/content.js`).
- **Server Hardening & Diagnostics**: Disabled `X-Powered-By`, added iframe-safe security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), enforced `16kb` request body limits, validated/bounded comments and subscriptions, added `/favicon.svg` & `/api/health`, and added clean Express error handling with graceful shutdown.
- **Smart Random Article Redirect**: Updated `/?random=1` to exclude the currently viewed article so readers always jump to a new post.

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
