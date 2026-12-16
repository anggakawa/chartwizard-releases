# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Jekyll, built by GitHub Pages' own action in `.github/workflows/pages.yml` and served at https://chart.codewizard.id (no
base path). Liquid layouts (`_layouts/default.html`, `_layouts/doc.html`), one include for the download page
(`_includes/home.html`), one stylesheet (`assets/site.css`), one script (`assets/site.js`) for the hero chart, the closer
band, reveals, tabs, the menu and the guide TOC. No bundler, no framework, no npm dependencies.

Release data is not written by hand. On every push to `main`, every published release and on demand,
`.github/scripts/release-data.mjs` asks the GitHub API for the newest release and writes `_data/release.json` (version,
installer URL, size, date in WIB, SHA-256). The build fails if the newest release has no Windows installer, so a broken
download button is never deployed. `.github/scripts/deploy-pages.mjs` deploys the built site under a commit made for that
run. Both scripts have tests: `node --test .github/scripts/`.

## Users

Retail traders on the Indonesia Stock Exchange (IDX/BEI), mostly on Windows 10/11 PCs, some on Apple Silicon Macs. They
read Indonesian first; some prefer English. They arrive from a link, a search or codewizard.id, and they want to know
what the app does, whether it is free, and how to install it. Some are developers who care that the core is open source
and that add-ons are possible.

## Product Purpose

The repository holds Chartwizard's installers and its public documentation; it has no source code. The site's job:

1. **Explain the product.** A local-first charting, scanning and research app for IDX, with an open-source core and a
   paid research add-on.
2. **Download and install.** Windows installer (newest release) or macOS arm64 DMG (Beta), with version, size, date and
   SHA-256 in view, and the unsigned-app warning explained.
3. **Make the open-core model legible.** Frame it as an Odoo-style open-core product: a free open-source core
   (Community) with proprietary add-on apps on top (Pro Research). Say what is open (chart, scanner, screener, sectors,
   paper trading, data adapters, MCP, Add-on SDK) and what Pro pays for (backtest, signal drilldown, strategy, intraday
   scanner, Record column).
4. **Activate Pro.** QRIS on the website or in the app, then sign in with the same email; or Lynk.id with email and
   order ID. The signed Pro Research add-on then installs itself.
5. **Teach the app.** The guides cover the first sync, charts, indicators, drawings, Scanner, Screener, Sectors, Broker
   flow, paper trading, Bar Replay, Backtest, strategy, MCP, activation, backup and troubleshooting.
6. **Present the Arthara partner offer.** Show Arthara Live as a separate paid add-on (Rp250.000/month, paid to
   Arthara, no API key) beside the direct Arthara API plans from arthara.id/api, so a visitor can choose between the
   partner add-on and bringing their own key.

Success means the download starts on the first click, the warning screens do not scare anyone off, and a buyer gets from
a payment to a working Pro Research engine without writing to support.

## Positioning

A product page and a manual for one desktop app, not a studio site and not a trading service. It shows what the app
really does (screenshots of the real app on an invented market, with fictitious tickers, companies and prices) and says
plainly that Chartwizard is charting software, not investment advice, that data comes from the user's own provider, and
that Pro pays for analysis, not for data. It also lays out the optional Arthara Live partner add-on and the direct
Arthara API plans, because market data is a separate purchase from Pro. It sits under codewizard.id and shares its
instinct for paper, ink and Instrument Sans, but has its own warmer, more editorial product-site language.

## Operating Context

Visitors arrive on a phone as often as on a PC, often to read the guide or find an order ID while the app is open
elsewhere. Downloads happen on the PC. GitHub Releases hosts the installers; Lynk.id and Sumopod (QRIS) handle payment;
the app's licence server checks the order; the app installs Pro Research from its signed registry. This site links to
all of them and changes none of them.

## Capabilities and Constraints

- Two languages from one template. Indonesian is the default at `/` (`index.html`), English at `/en/`
  (`en/index.html`). Every string on the download page lives in `_data/i18n.yml` under `id` and `en`; strings may hold
  HTML, `%file%` becomes the installer's name and `%version%` the release version.
- The guides stay plain Markdown so they read on GitHub too. `_config.yml` gives each its layout, language, title and
  other-language link. `ACTIVATE-PRO.md` holds both languages on one page (Indonesian first, then `#english`).
- Download links, release data, Lynk.id product links and the activation steps are content owned outside the design. A
  design change must not edit them.
- Pro is bought through `/checkout/` (`/en/checkout/`): plan, order summary, agreement, then the plan's Lynk.id page or a
  QRIS page on Sumopod. The site takes no payment itself. It asks for an email only for QRIS, sends it to the licence
  server and stores none. `qris_checkout` in `_config.yml` controls whether QRIS shows; `/checkout/selesai/`
  (`/en/checkout/done/`) follows a QRIS order until it is paid.
- `/syarat/` (terms and refunds), `/privasi/` and `/kontak/` hold both languages on one page, like `ACTIVATE-PRO.md`. The
  contact details come from `contact_email` and `contact_whatsapp` in `_config.yml`.
- The site does not print Pro prices in a hard-coded comparison table; the price cards read from `i18n.yml`, and the
  Lynk.id pages remain the source of truth.
- Screenshots in `images/` are captures of the real app running on a fictitious market (invented tickers, companies and
  prices). Do not retouch or recolour them, and never replace them with captures that show real market data. Market data
  belongs to its providers and is not ours to publish. The same goes for social media: use illustrations, or data from a
  source that allows publishing it.
- Never promise Yahoo Finance data in Pro promotion. Yahoo is labelled experimental, free and may break; the Pro price
  pays for the analysis features, not for data.
- Arthara Live is a separate partner add-on, not part of Pro. Its Rp250.000/month price and the direct API plan prices
  (Sandbox, Investor, Analyst, Quant, Desk, Enterprise) live in `_data/i18n.yml`; arthara.id/api is the source of truth,
  and the page links there. Update the numbers when Arthara changes them.
- SEO lives in `_layouts/default.html` and the page front matter (static files have none): per-page titles and descriptions, self-canonical URLs, reciprocal `hreflang` links for translated pages (Indonesian is `x-default`), Open Graph/Twitter tags, robots meta, and JSON-LD (Organization, WebSite, SoftwareApplication + FAQPage on the download pages, TechArticle on guides, WebPage and BreadcrumbList elsewhere). `sitemap.xml` is generated from `site.pages`, skips pages with `sitemap: false` (checkout and 404), and lists `xhtml:link` alternates for translated pages. `/checkout/` and `/en/checkout/` are `noindex, follow`; `404.html` is `noindex` with no canonical or schema. `robots.txt` and `llms.txt` are static files.
- `DESIGN.md`, `PRODUCT.md` and `README.md` are excluded from the build.

## Brand Commitments

- The name is Chartwizard, one word. The studio is Codewizard (codewizard.id). Neither is CODE WIZARD INC or Code Wiz.
- The app icon (`assets/logo.svg`) is used as it is.
- Visual direction: warm paper, deep green-black ink, one signal green and a lime highlight; Instrument Sans for the
  interface, Instrument Serif italic for editorial accents, system monospace for literal data. Rounded cards and pills,
  soft shadows, a dark "instrument panel" for the app and the open-core sections. The app's own screenshots keep their
  own colours.
- The footer states that Chartwizard is charting software, not investment advice, and that Pro pays for analysis, not
  data.
- Open source is a product fact, not a badge: the Apache-2.0 core, the Pro Research add-on and the Add-on SDK are part
  of the page's story.

## Design System

Recorded in `DESIGN.md`; applied through custom properties at the top of `assets/site.css`. The two must stay in step.

Color: `--paper`, `--paper-2`, `--surface`, `--ink`, `--ink-2`, `--muted`, `--muted-2`, `--line`, `--line-strong`,
`--signal`, `--signal-2`, `--lime`, `--coral`, `--gold`, `--dark`, `--dark-2`, `--dark-3`, `--dark-muted`, `--dark-ink`.
Hue is used for the signal green, the lime highlight and the chart's up/down colours; status and bias never rely on
colour alone.

Type: `--font-sans` (Instrument Sans, self-hosted), `--font-serif` (Instrument Serif, self-hosted), `--font-code`
(system monospace, literal data only). Sizes and weights are in `site.css` and `DESIGN.md`.

Spacing: `--space-1` through `--space-11`, `--gutter`, `--section-y`, `--header-h`.

Radius: `--radius-xs` through `--radius-xl`, `--radius-pill`. The app icon keeps its own corners.

Motion: the hero chart draws itself and then scans; the headline rises out of its mask; blocks reveal on scroll; the
scanner tape and trust strip drift; tabs crossfade; the closer's candlestick band moves. All of it pauses off-screen and
when the tab is hidden, and `prefers-reduced-motion` turns it off and draws the charts as still frames.

## Evidence on Hand

- Current app screenshots on a fictitious market: `images/app-chart.webp` (KAPA with a double bottom breakout),
  `images/app-scanner.webp` (Scanner), `images/app-screener.webp` (Screener), `images/app-sectors.webp` (Sectors with
  Technology drill-down), `images/app-trade.webp` (paper trading panel). 1440×900, captured from Chartwizard 0.9.2.
- Guide pictures: `images/lynk-receipt.png` (Lynk.id receipt) and `images/settings-licence.png` (Settings → Pro
  Research). The latter should be refreshed when the settings UI changes.
- The hero chart is an illustration generated in `assets/site.js` from a seeded random walk, labelled as fictitious.
  The scanner strip is `_data/scanner_sample.yml`, also labelled fictitious.
- Release facts come from GitHub Releases at build time.
- Absence: no user counts, reviews or testimonials. Do not add any.

## Product Principles

- Lead with the chart and the open-core fact, not with a feature list.
- Show the real app, never a mock-up, and never on real market data.
- Say plainly why Windows and macOS warn, and how to check the file.
- Every string in both languages, from one place.
- Make the free/pro boundary honest: no paywall on the chart, Scanner, Screener, Sectors or paper trading.
- The guides work on GitHub and on the site.

## Accessibility & Inclusion

Readable without JavaScript: the tour falls back to all screenshots one after another, the mobile menu is a `<details>`,
the FAQ is native `<details>`, the hero has a static chart fallback, the header is usable, and every link works. Keyboard:
the tour follows the ARIA tab pattern (arrows, Home, End); focus is a 2px signal-green ring. Every screenshot has a
descriptive alt text in both languages. Status and bias never depend on colour alone. Layouts hold at 375px with no
sideways scroll. Reduced motion is honoured throughout.
