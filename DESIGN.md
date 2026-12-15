---
name: Chartwizard
description: Product site for an open-core, local-first IDX charting app. Warm paper, deep ink, one signal green, an editorial serif accent and a living chart.
colors:
  paper: "#f6f3ea"
  paper-2: "#eee9dc"
  surface: "#fffdf7"
  ink: "#11150f"
  ink-2: "#2d342a"
  muted: "#5f6558"
  line: "#d8d3c4"
  signal: "#196b4f"
  signal-2: "#2b8a67"
  lime: "#b9f46b"
  coral: "#d95d46"
  gold: "#d2a33a"
  dark: "#0a0f0c"
  dark-2: "#101711"
  dark-muted: "#a8b0a2"
  dark-ink: "#f4f6eb"
typography:
  display:
    fontFamily: "Instrument Sans, Segoe UI, sans-serif"
    fontSize: "clamp(3.2rem, 6.6vw, 6.4rem)"
    fontWeight: 600
    lineHeight: 0.82
    letterSpacing: "-0.065em"
  headline:
    fontFamily: "Instrument Sans, Segoe UI, sans-serif"
    fontSize: "clamp(2.3rem, 5vw, 4.2rem)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.05em"
  editorial:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1em"
    fontWeight: 400
    fontStyle: italic
    letterSpacing: "-0.055em"
  lead:
    fontFamily: "Instrument Sans, Segoe UI, sans-serif"
    fontSize: "clamp(1.05rem, 1.4vw, 1.22rem)"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Instrument Sans, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Instrument Sans, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
  mono:
    fontFamily: "ui-monospace, Cascadia Mono, Consolas, monospace"
    fontSize: "0.68rem"
    fontWeight: 500
    letterSpacing: "0.1em"
rounded:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "28px"
  xl: "44px"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "7": "2rem"
  "8": "2.5rem"
  "9": "3rem"
  "10": "4rem"
  "11": "5rem"
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  section: "clamp(4.75rem, 9vw, 8.5rem)"
  header: "4.5rem"
components:
  primary-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 1.45rem"
    height: "3.25rem"
  primary-button-hover:
    backgroundColor: "{colors.signal}"
  outline-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    borderColor: "{colors.line-strong}"
    rounded: "{rounded.pill}"
  light-button:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.lg}"
    padding: "2rem"
  dark-card:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.dark-ink}"
    rounded: "{rounded.xl}"
  code-window:
    backgroundColor: "{colors.dark-2}"
    borderColor: "rgba(244,246,235,.22)"
    rounded: "{rounded.md}"
  chip:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.line}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
---

# Design System: Chartwizard

## Overview

**Creative North Star: "The Living Instrument"**

Chartwizard is a local-first charting instrument. The site should feel like the desk around it: warm paper, a deep
green-black ink, a single signal green, and a chart that keeps moving. The first screen pairs a large editorial
headline — *Chart. Scan. Backtest.* — with a dark app window whose candles draw themselves, a moving average settles, a
double bottom traces in, and a scan line crosses the plot. The rest of the page alternates between warm paper sections
and dark, rounded instrument panels, with real screenshots of the app on an invented market.

The design is still the Codewizard family: Instrument Sans, restrained palettes, a visible left edge and a dislike of
decoration for its own sake. It is warmer and more dimensional than codewizard.id, because a charting product benefits
from a little contrast, a little depth and a living surface. Instrument Serif italic appears only as an editorial
accent, never as body text.

**Key Characteristics:**

- Warm paper (`#f6f3ea`), deep ink (`#11150f`), one signal green and a lime highlight
- A dark "instrument" surface for the hero window, the open-core panel, MCP and the closer
- Instrument Sans + Instrument Serif italic + system mono for literal data
- Rounded cards and pills, hairline rules, soft layered shadows
- Real app screenshots in dark frames, on fictitious data
- Motion that explains the product: candles print, the tape drifts, hairlines draw, tabs crossfade
- Indonesian at `/`, English at `/en/`; one template for both

## Colors

### Primary

**Signal green** (`#196b4f`) is the interface accent: eyebrows, links on hover, the focus ring, the italic word in the
hero. **Lime** (`#b9f46b`) is the highlight on dark surfaces: the download arrow, the Pro badge, the live dot, the
pattern line, the primary button in the closer.

There is no blue-for-links rule. A link is ink with an underline; the underline goes to signal green on hover.

### Neutral

- **Paper** (`#f6f3ea`): the page field.
- **Paper 2** (`#eee9dc`): the soft data section and small washes.
- **Surface** (`#fffdf7`): cards, code panels on light ground, screenshot frames.
- **Ink** (`#11150f`): headings, body, primary buttons, dark sections.
- **Ink 2** (`#2d342a`): long-form text and table rows.
- **Muted** (`#5f6558`): explanations, captions, labels.
- **Line** (`#d8d3c4`): hairlines, card borders, table rules.
- **Dark** (`#0a0f0c`): the hero window, open-core, MCP and the closer.
- **Dark 2** (`#101711`): code windows inside dark sections.
- **Dark muted** (`#a8b0a2`): secondary text on dark.
- **Dark ink** (`#f4f6eb`): text on dark.

### Semantic

- **Coral** (`#d95d46`): falling candles, invalidation levels, bearish markers.
- **Gold** (`#d2a33a`): forming states, neutral markers.

Status and bias never rely on colour alone: the app screenshot carries its own labels, and the illustrated chart uses
fill, outline, and text as well as hue.

## Typography

**Display and body:** Instrument Sans, self-hosted at `assets/fonts/instrument-sans-latin.woff2` under the SIL Open Font
License. Weights 400 and 600.
**Editorial accent:** Instrument Serif italic, self-hosted at `assets/fonts/instrument-serif-italic-latin.woff2`.
**Code:** the system monospace, only for literal data: tickers, prices, commands, hashes, labels.

**Character:** a modern grotesque with tight display tracking, a warm italic serif for one word, and a monospace label
that reads like an instrument panel. The hero is large and editorial; section heads are smaller and still tight; body
copy is generously spaced and never wider than about 44rem.

### Hierarchy

- **Display** (600, `clamp(3.2rem, 6.6vw, 6.4rem)`, line-height 0.82, tracking -0.065em): the hero.
- **Headline** (600, `clamp(2.3rem, 5vw, 4.2rem)`, line-height 0.98): section heads and the closer.
- **Editorial** (Instrument Serif italic): one accent word in the hero and one in the OG image.
- **Lead** (400, `clamp(1.05rem, 1.4vw, 1.22rem)`, line-height 1.65): section intros.
- **Body** (400, 1.0625rem, line-height 1.6): paragraphs; 1.7–1.75 in the guides.
- **Mono label** (500, 0.68rem, letter-spacing 0.1em, uppercase): eyebrows, release labels, chart tags.

### Named Rules

**The One Accent Rule.** Signal green is the interface accent. Lime is the highlight on dark surfaces. Do not add a
second decorative hue; coral and gold belong to the market data and the chart.

**The Serif Accent Rule.** Instrument Serif appears in italic, as one word or one line. It never becomes body copy, a
button label or a data label.

## Layout

Every page sits in a centred 84rem shell (`.wrap`) with `--gutter` padding, which is `clamp(1.25rem, 4vw, 3.5rem)`.
The header, hero copy, sections, guides and footer share that inner edge on wide screens, and keep a 1.25rem edge on a
phone. The shell never shrinks on ultrawide displays: the content keeps 77rem of usable width instead of squeezing
between two growing gutters.

The download page, top to bottom: header; hero (copy left, living chart right from 980px, stacked below); scanner tape;
trust marquee; tour; open source; pricing and comparison; partner offering (Arthara Live and the direct Arthara API);
data and providers; MCP; install; FAQ; closer; footer. Each section sits under a hairline and is padded by
`--section-y`.

Dark sections are rounded panels: `width: min(100% - 1.5rem, 90rem)`, `border-radius: var(--radius-xl)`, a 1.5rem
margin around them. They are not full-bleed colour fields.

At 980px the hero stacks, the nav moves into the mobile menu, the tour and partner card become one column. At 720px
buttons go full width, the release row folds to two columns, price cards stack, the data flow becomes vertical and the
provider grid becomes one column. Nothing scrolls sideways at 375px.

## Elevation & Depth

Soft layered shadows, not heavy drop shadows. Cards sit a few millimetres above the paper (`--shadow-sm`), screenshot
frames and the hero window a little more (`--shadow-md`, `--shadow-dark`). Dark panels do not float; they are inset
fields with a large radius.

### Shadow Vocabulary

- `--shadow-sm`: cards, provider tiles, compare table.
- `--shadow-md`: screenshot frames, floating cards.
- `--shadow-lg`: the Pro price card.
- `--shadow-dark`: the hero app window and code windows.

### Named Rules

**The Instrument Panel Rule.** Dark surfaces hold the product: the hero window, open source, MCP and the closer. The
rest of the page is paper. Do not put a dark panel behind every other section.

**The Soft Lift Rule.** Hover raises a card by 2–3px and deepens its shadow; it never scales the card or rotates the
content.

## Shapes

Cards use 18–28px radii; the big dark sections use 44px; buttons and chips are pills. The app screenshot itself keeps
its own square-ish window corners inside a rounded frame. The only other curves are the chart's pattern points, the
live dot and the rings behind the hero window.

## Components

### Buttons

- **Primary** (`.btn-primary`): ink with paper text, 3.25rem tall in the hero, pill, with a lime download arrow. Hover
  goes to signal green and lifts 1px. The Windows button points at the newest installer from `_data/release.json`;
  never edit that link by hand.
- **Outline** (`.btn-outline`): ink outline on paper. Hover fills the surface.
- **Light** (`.btn-light`): lime with ink text, used on dark surfaces.
- **Ghost light** (`.btn-ghost-light`): transparent with a dark hairline, used for the Mac button on dark.
- **Text link** (`.text-link`): ink with a 1px underline that leaves to the right and returns from the left on hover.
  On dark, paper text and a lime hover.

### Navigation

Logo and wordmark, then Fitur, Open source, Harga, Panduan and Aktivasi Pro. Each nav link is at least 2.75rem tall;
hover draws a 1px underline from the left, and the current page keeps it. The header is sticky and transparent at the
top; after 10px it gains a frosted paper background, a hairline and a soft shadow. The download pill and the language
switch sit on the right. Below 980px the nav collapses into a `<details>` menu; the language switch stays visible.

### Hero

A large three-line headline: *Chart. Scan.* / *Backtest.* in serif italic / *Semua di PC-mu.* The first line is
nowrap on desktop and wraps only when it must. The lead is capped at 38rem. The download buttons, the guide link, three
proof points and a four-column release row follow. The right side is an app window: a dark instrument panel with the
live chart illustration, an in-chart pattern card (double bottom, target, invalidation, score), a fictitious-data label,
and one floating scanner card above the window. The chart is generated in `assets/site.js`; the candles print, the
pattern traces, the last price pulses and a scan line sweeps. Reduced motion draws one still frame.

### Scanner tape

One day's setups from `_data/scanner_sample.yml` between two hairlines, scrolling left in 72s and pausing under the
pointer. Each item: code in ink, a bias dot, the pattern name, and a status pill. The label says the data is fictitious.
Reduced motion turns it into a scrollable static row.

### Trust marquee

A dark ink strip after the hero with six product facts, drifting slowly and pausing under the pointer. Reduced motion
wraps the facts into a static centred row.

### Product tour

Five tabs (Chart, Scanner, Screener, Sektor, Paper), each showing a real 1440×900 screenshot in a rounded dark frame,
with a short title, body and tag list. Tabs are text pills; the selected one is ink with paper text. Arrow keys, Home
and End move between them. Without JavaScript the tabs hide and all five panels show one after another.

### Open source

A dark rounded panel: the headline "Open source core, plus proprietary add-ons."; a code window with the four build
commands; chips for Apache-2.0, GitHub, the Add-on SDK and proprietary add-ons; and two lists, **Community · open
source** and **Pro Research · proprietary add-on**. The lists are the honest boundary, not a marketing table, framed
in the Odoo-like open-core model: a free open-source core with paid proprietary add-ons on top. A note links to the
trademark policy.

### Pricing

Free and Pro side by side. Free is a paper card with the Apache-2.0 status, a Rp0 price and the core list. Pro is a dark
card with a green glow, monthly and yearly prices stacked, the Pro list, two Lynk.id buttons and the activation link.
Both cards stretch to the same height; the Free CTA sits after its list rather than at the very bottom. A comparison
table follows, with a check or a dash in each column. The footnote says Pro pays for analysis, not data, and that one
licence covers two computers.

### Partner offering

A two-sided card between pricing and data. The left side is dark: the **Arthara Live** add-on, its partner badge, the
Rp250.000/month price paid to Arthara (payment-method fee extra), three concrete features and a link to the Arthara API
page. The right side is paper: the direct Arthara API price list — Sandbox (free, 100 requests), Investor Rp149.000,
Analyst Rp499.000, Quant Rp1.490.000 with live stream, Desk Rp2.999.000 and Enterprise custom — with a note that live
stream starts on Quant, that 3/6/12-month terms exist, and a link to arthara.id/api. A small disclaimer says Arthara is a
partner service and that Chartwizard does not sell Arthara data. The section exists so the partner add-on and the
bring-your-own-key API are both visible offers, not a footnote inside a provider card.

### Data and providers

A horizontal flow diagram (Provider → Local SQLite → Chartwizard → AI agent) with a dot-grid field, a slow sheen,
connector lines drawn as flat ECG traces with a glowing heartbeat pulse traveling along each line, and a sequential
ring/glow that wakes each node in turn. It is followed by six provider cards: EODHD, Yahoo Finance, Arthara, Invezgo,
Arthara Live and Local live feed; Arthara and Arthara Live carry links to the API pricing and to the partner offering.
A green note says nothing is sent to a Chartwizard server. On mobile the flow becomes vertical with the heartbeat
traces rotated; reduced motion leaves static ECG lines.

### MCP

A dark rounded panel with copy on the left, the exact `claude mcp add` shape in a code window on the right, and a row of
tool chips. The copy is explicit that MCP is off by default, lives only while the app is open, and that core tools are
free while backtest and strategy need Pro.

### Install

Two cards, Windows and macOS, three steps each. The step number is a circle: outlined for a normal step, ink-filled with
a lime number for a warning (SmartScreen, Gatekeeper). A warning's note sits on paper-2 with a lime left rule. Below,
the SHA-256 card on dark and the Linux headless card on paper.

### FAQ

A sticky heading on the left, native `<details>` rows on the right, between hairlines. The plus turns into a lime cross
when open. The answers are long-form and link to the source, the boundary and the guides.

### Guides

`TUTORIALS-ID.md`, `TUTORIALS.md` and `ACTIVATE-PRO.md` stay plain Markdown, so GitHub shows them too; `_config.yml`
gives them the `doc` layout, their language, title and the link to the other language. The page is a 48rem reading
column with a sticky auto-generated table of contents on the right, a back link and a help block. Headings sit under
hairlines, tables have hairline rows with an ink rule under the head, and pictures sit in a hairline frame at their own
size. The TOC is generated by `assets/site.js` from the h2/h3s; without JavaScript the article still reads.

### Motion

- **Entrance.** The headline lines rise out of their masks; the lead, buttons, proof and release row fade up; the app
  window rises while its candles print; the scanner card floats; the tape starts drifting.
- **Reveal.** Each block below the fold arrives once as it scrolls in, staggered by its siblings. Hairlines are already
  in place; the content is what moves.
- **Hover.** Links share one underline that leaves to the right and returns from the left. Cards lift 2–3px. Tabs fill.
- **Charts.** The hero canvas draws, pulses the last price and sweeps a scan line. The closer band slides a candlestick
  tape with a moving average. Both pause off-screen and when the tab is hidden.

`prefers-reduced-motion` turns all of it off: no entrance, no reveal, no drift, no scan line; the charts are drawn once
as still frames and the tape becomes a scrollable row.

## Do's and Don'ts

### Do:

- **Do** add strings to both `id` and `en` in `_data/i18n.yml`, never to the template.
- **Do** show new app screenshots as they are, in the same dark frame, on fictitious data.
- **Do** tell a state by fill, outline, label or strike-through when the app tells it by colour.
- **Do** keep every page on the one left edge, from header to footer.
- **Do** check both `/` and `/en/` at 375px after a layout change.
- **Do** keep the free/pro boundary accurate: daily and weekly Scanner, Screener, Sectors, broker flow, paper trading
  and CSV are free.

### Don't:

- **Don't** add a second decorative hue, a gradient wash behind every section, or a glow on paper cards.
- **Don't** recolour, tint or crop the screenshots or the app icon to fit the palette.
- **Don't** use Instrument Serif for body copy or interface labels.
- **Don't** put a dark panel behind every section; dark is for the instrument surfaces.
- **Don't** change download links, release data, prices, or the Lynk.id and activation instructions for a design change.
- **Don't** invent features, screenshots or numbers the app does not have.
