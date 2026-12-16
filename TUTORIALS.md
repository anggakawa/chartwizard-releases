# Chartwizard tutorials

Short walkthroughs for each part of the app. Labels in **bold** are what you see on screen.

## 1. First start: get the data

Chartwizard keeps market data on your PC, so it needs one sync before the charts fill.

1. Open **Settings → Data provider**.
2. Pick a provider, then agree to its data-source notice. The notice appears once for each provider, and Chartwizard
   downloads nothing from one until you agree. The data comes from that provider to your PC, under your own agreement
   with it. Chartwizard does not sell data and is not affiliated with Yahoo, EODHD, Arthara or Invezgo.
   - **Yahoo Finance** needs no token, but it is **experimental, free and may break**: an unofficial source that can
     change or stop at any time. Choosing it starts a sync immediately. Yahoo has no sector data.
   - **EODHD** needs your own API token. Paste it into **EODHD API token** and choose **Save**; saving starts a sync.
     The token is stored encrypted on your PC.
3. Wait for the first sync to finish. The status bar at the bottom shows its progress and result.

After that the app syncs by itself on weekdays after the market closes, at 17:00 WIB unless you change it under
**Settings → Auto-sync**. To sync now, choose **Sync now** in the status bar. **Sync now** during market hours also adds
today's live bar (about 15 minutes delayed), which the chart draws hollow.

Extra data is optional and uses your own keys: **Arthara** for broker summary, exact foreign flow, IDX-IC classification
and fundamentals; **Invezgo** for broker summary and order flow; **Arthara Live** for live quotes, order book and tape;
and **Local live feed** for data your own script sends to `127.0.0.1`.

## 2. Read a chart

1. Open the **Chart** tab. It starts on the IHSG index (`JKSE.INDX`).
2. Type a code or a company name in the search box at the top, then press **Enter** or click a result.
   **Esc** clears the box.
3. Choose **1D** for daily bars, **1W** for weekly bars, or an intraday timeframe (**1m, 5m, 15m, 30m, 1h, 4h**) with
   Yahoo Finance as the provider.
4. Scroll to zoom and drag to move through history. **Alt+R** resets the view.

The chart has three main panes: price, volume and RSI (with dashed 70/30 lines). The legend at the top left follows your
mouse and shows the open, high, low, close, change, volume and RSI for that bar.

**Patterns.** Chartwizard finds patterns on its own and draws them on the price pane. The toolbar controls which ones
show:

- **Classic**, **S/R**, **Candles** and **Divergence** switch each kind of pattern on or off.
- **Recent** shows patterns that ended in the last 120 bars, and **All** shows every pattern in the history.
- **Score ≥** hides patterns below a score (0 to 1).
- **Reversal + conf.** keeps only reversal patterns with a confirmation.
- **Unusual vol** marks bars whose volume is 2.5× the 20-day average: orange for absorption (a small body), blue for a
  strong close.
- **Adjusted** shows prices adjusted for splits and dividends (on by default).

The **Patterns** list on the right shows each pattern's status, end date, score, **Target** and **Invalid.** level.
Click one to zoom the chart to it. With Pro, the list also shows a **Record**: the 20-day win rate and number of past
signals for that pattern.

**Watchlist.** Choose **+** next to **Watchlist** to add the open stock, and click an entry to open it again. Rows show
the price and a sparkline; with live data, the price and order-book pressure update too.

**Themes.** Click the palette button at the top right, or open **Settings → Appearance**, to change the app's colours:
**Midnight** (the default dark look), **High contrast**, **Daylight** (white), **Washi** (soft Japanese colours),
**Sakura** (pastels) and **Colorblind** (blue up, orange down). Below the themes, **Candle outline** puts a black
**Thin** or **Bold** outline around every candle. Both choices apply at once and are remembered.

## 3. Indicators, drawings and the workspace

**Indicators.** Choose **Indicators** in the chart toolbar, search by name, or browse **Moving averages**, **Trend**,
**Volatility**, **Momentum**, **Volume** and **Fibonacci**. Click an indicator to add it. The dialog stays open, so you
can add several; press **Esc** or **Close** when done.

Available indicators include moving averages (simple, exponential, multiple and volume-weighted), Supertrend, DMI,
Bollinger Bands, Donchian Channels, ATR, MACD, Stochastic, OBV, Accumulation/Distribution, Chaikin Money Flow, MFI,
Anchored VWAP, Auto Fib Retracement, Auto Fib Extension, Golden Pocket, Hull MA, Ichimoku, Parabolic SAR, Pivot Points,
Keltner Channels, Stochastic RSI, CCI, Williams %R, ROC and VWAP Bands.

Each indicator gets a row in the legend with three buttons: **Show/Hide**, **Settings** (inputs and a **Style** tab for
each line's colour, thickness and style) and **Remove**. **Defaults** restores the original settings. Your indicators are
remembered the next time you open the app.

**Drawings.** The drawing tools sit on the left edge of the chart: trend line, ray, horizontal line/ray, fib
retracement, trend-based fib extension, rectangle, price range, parallel channel, SMC order block/zone, long position
and short position. **Magnet** snaps a point to the nearest open/high/low/close. **Delete** or **Backspace** removes the
selected drawing; **Esc** cancels. **Hide drawings** hides without deleting, and **Remove all drawings** deletes every
drawing on that stock after asking you to confirm. Drawings are saved per stock.

**Workspace.** The layout button opens **1, 2 or 4 charts**; each pane can have its own symbol and timeframe.
**Compare** adds a comparison symbol on a percentage scale. **Ctrl+K** opens the command palette. **Alt+O** opens the
Object Tree to lock or hide drawings. **Replay** starts Bar Replay, and **Trade** opens the paper trading panel.

## 4. Find setups with the Scanner

The Scanner lists every live pattern across the markets stored in your database.

1. Open the **Scanner** tab and pick a **Timeframe** (**1D**, **1W**, or **1h/4h** with Pro and Yahoo Finance).
2. Narrow the list:
   - **Kind**, **Bias** (Bullish, Bearish, Neutral) and **Status** (Forming, Confirmed, Breakout, Failed).
   - **Patterns**: tick specific patterns to show only those.
   - **Min score**, **Confluence**, **Trend**, **Zone**, **Trendlines**, **Min R:R**, **Vol vs 20d** and
     **Avg value 20d**.
   - **Rules**: add technical rules such as price above SMA 20 or a volume ratio.
3. Use **Presets** such as **Trend Breakouts**, **Uptrend Pullbacks**, **Squeeze**, **Volume Spikes** or **Bearish
   Breakdowns**, then save your own.
4. Click a column heading to sort, click a row to open the chart, or turn on **Preview** to see the chart beside the
   table. **↑/↓** moves between rows, **W** adds to the watchlist, **Enter** opens the chart.
5. **Copy tickers** copies the visible codes; **Export CSV** saves the list as a spreadsheet.

The daily and weekly Scanner is free and complete for everyone. With Pro, the **Record** column shows the 20-day win
rate and number of past signals, and the **1h/4h** Scanner covers IDX stocks above the traded-value floor.

## 5. Screen stocks with the Screener

The Screener filters every stock by price, returns, trend, volume and fundamentals. It is free.

1. Open the **Screener** tab and choose a ready-made screen under **Preset**, for example **Most Active**,
   **Top Gainers**, **Top Losers**, **Unusual Volume**, **Near 52-Week High**, **Low P/E** or **High Dividend Yield**.
2. To build your own, choose **Create screener**, or **Edit** on a preset:
   - Give it a **Name** and a **Description**.
   - Under **Filters**, choose **Add filter** (or **Add Ratio vs Ratio**), pick a metric, choose **at least** or
     **at most** and enter a value. A stock must pass every filter.
3. Choose **Metrics** to pick the columns, and click a column heading to sort.
4. Choose **Save as new** to keep your screen; it then appears under **Saved**. **Save** updates a saved screen.
5. Click a row to open the stock on the Chart tab. **Export** saves the result as CSV.

## 6. Follow sector rotation

The **Sectors** tab shows which sectors are gaining or losing strength against IHSG. It is free, but needs sector data:
EODHD provides it, or Arthara provides IDX-IC classification. Yahoo Finance has none.

1. Open the **Sectors** tab. Choose **Daily** or **Weekly** for the graph, and a **Liquidity ≥** level to leave out
   thinly traded stocks. Choose **Sector**, **Subsector** or **Industry** for the grouping level.
2. Read the graph (a relative rotation graph). Each sector sits in one of four corners:
   - **Leading**: stronger than IHSG and still gaining.
   - **Weakening**: stronger than IHSG but losing momentum.
   - **Lagging**: weaker than IHSG and still losing.
   - **Improving**: weaker than IHSG but gaining momentum.

   Sectors tend to rotate clockwise through these corners. **How to read this** explains it in the app.
3. The table on the right has two views: **Rotation** (quadrant, strength against the market and momentum) and
   **Returns** (1D to 1Y returns, **Absolute** or **vs IHSG**).
4. Click a sector on the graph or in the table to list its stocks with their returns, strength against IHSG and against
   the sector, and their weight. Click a stock to open its chart.

## 7. Broker flow and live data

The **Broker flow** tab shows who is buying and selling, and where a broker is moving. It is free; the data comes from
your own **Arthara** or **Invezgo** key, or from the **Arthara Live** add-on.

- **Stocks**: stocks with their top buyer and seller brokers, net value, and position changes.
- **Brokers**: brokers and the stocks they are leaving or entering.
- **Stock**: one stock's daily broker summary, split into local and foreign.
- **Broker**: one broker's report, including positions still held back.

With **Arthara**, the **Brokers** panel beside the chart shows the broker summary, and the **Net Foreign** pane shows
exact foreign flow. A value still estimated from idx.co.id is marked `≈`.

**Live data.** **Arthara Live** (a separate add-on, Rp250,000/month paid to Arthara; payment-method fee extra) adds live
quotes, order book, tape and radar with no API key. If you already have your own Arthara API plan, put your API key under
**Settings → Arthara**; direct API plan prices are at [arthara.id/api](https://www.arthara.id/api). **Local live feed**
accepts quotes, order books and alerts from your own script over `127.0.0.1` with an `X-Bridge-Token` header.
Chartwizard never connects to a broker and never passes that data on.

## 8. Paper trading and Bar Replay

Paper trading is free for everyone. It has separate IDR and USD wallets, starting at Rp100,000,000 and $10,000, stored
in SQLite.

1. Choose **Trade** in the chart toolbar to open the **Order panel**.
2. Choose **Market**, **Limit** or **Stop**, then size the order with **IDR**, **Lots**, **% equity** or **Risk**. Add an
   optional **Stop loss** and **Take profit**, or use **Use 2%** / **Use 5%**.
3. Choose **Buy** or **Sell**. The position appears on the chart with draggable SL/TP lines; pending orders can also be
   changed or cancelled from the chart.
4. The **Positions**, **Orders** and **History** tabs summarise the portfolio. **History** can export trades as CSV.

**Bar Replay.** Choose **Replay** in the toolbar, click a historical candle to cut the chart, then step or play
(`0.5×`–`4×`). There is no lookahead: candles after the cut stay hidden. You can trade in a separate replay wallet and
review the session against Buy & Hold at the end.

## 9. Backtest and strategy (Pro Research)

Backtest is part of **Pro Research**, an official add-on that the app downloads and installs after a Pro licence is
active. Open **Backtest** or **Scanner** once while online; the app shows **Installing Pro Research…** for a moment,
then the features work.

**Backtest.** The **Backtest** tab shows each pattern's past signals on IDX: signal count, win rate, returns, and how
often the target was reached, under the current engine thresholds. Click a row for the **signal drilldown**: the past
signals, dates, outcomes and chart. The backtest is rebuilt after a rescan or a threshold change (about 25 minutes for
the whole market).

**Strategy.** Choose **Exit rules** to turn the same signals into trades with **Stop**, **Target**, **Trailing stop**,
**Maximum hold** and **Cost**. The result shows win rate, average win/loss, profit factor, expectancy and how each trade
ended. Changing an exit rule recalculates without a rebuild.

**Scanner Record.** With Pro, every Scanner row shows a 20-day **Record**: the win rate and number of past signals for
that pattern and stock. Click it to open the backtest detail.

A backtest describes what past signals did. It does not predict the next one.

## 10. AI agents with MCP

With MCP, Claude Desktop and Claude Code can read Chartwizard data over a local pipe. It is **off by default** and only
lives while Chartwizard is open.

1. Open **Settings → AI agents (MCP)**.
2. Turn on **Allow AI agents to read Chartwizard data and change the engine thresholds**.
3. Copy the configuration the app shows:
   - **Claude Desktop**: paste the JSON into `claude_desktop_config.json`, then restart Claude Desktop.
   - **Claude Code**: run the `claude mcp add chartwizard …` command once in a terminal.
4. Ask things like “chart ARNB today”, “what setups are live in the Scanner”, or “compare the win rate of a double
   bottom and an ascending triangle”.

The fifteen MCP tools cover status, tickers, the watchlist, the indicator catalogue, chart data (CSV), chart images,
the Scanner, screens, running a screen, sectors, engine thresholds, the backtest, strategy, and broker flow. Core tools
are free; `get_backtest`, `run_strategy` and `set_engine_settings` need Pro Research.

An agent cannot sync or edit the watchlist. The only thing it can change is the engine thresholds
(`set_engine_settings`), which triggers a rescan and backtest rebuild. What an agent reads is sent to that agent's AI
provider.

## 11. Activate Pro

The step-by-step guide with pictures, in Indonesian and English, is [how to activate Pro](ACTIVATE-PRO.md).

1. Buy Pro on Lynk.id: [monthly](https://lynk.id/codewizard/0j4z82e188gn) or
   [yearly](https://lynk.id/codewizard/jr2qg5k48m85), or pay with **QRIS** on the
   [checkout page](https://chart.codewizard.id/en/checkout/) or in the app.
2. In Chartwizard, open **Settings → Pro Research**.
3. For a Lynk.id purchase, enter the **Email used to pay** and the **Order ID** from your Lynk.id receipt, then choose
   **Activate**. For QRIS, sign in under **Settings → Account** with the email you paid with.
4. For a Lynk.id purchase, the section then shows your **Licence key**. Choose **Copy** and keep it.

**Second PC.** One licence covers 2 PCs. On the second PC, enter the same email and order ID, or paste the licence key
under **Licence key** and choose **Activate with key**. If you paid by QRIS, just sign in with the same email.

**Third PC.** If both seats are taken, the app lists your PCs with when each was last seen. Choose **Release** on one
you no longer use to free its seat. For a QRIS purchase, [contact us](https://chart.codewizard.id/kontak/#english).

**Renew.** Buy again with the same email, then choose **Refresh** in **Settings → Pro Research**. For QRIS, choose
**Refresh entitlements** in **Settings → Account**.

## 12. Back up and restore

- **Settings → Database → Back up…** saves a copy of your data where you choose.
- **Restore…** replaces the data with a backup you pick, and the app restarts.
- Automatic daily backups live in `backups\`, keeping the three newest.

Your data lives in `%APPDATA%\idx-chart`. Uninstalling keeps it, so reinstalling picks up where you left off.

## Keyboard shortcuts

| Key | What it does |
|---|---|
| **Ctrl+K** | Command palette |
| **Enter** | In the search box, opens the stock. In a table, opens the row. |
| **Esc** | Cancels a drawing, returns to the cursor, clears the search box or closes a dialog |
| **Delete** / **Backspace** | Removes the selected drawing |
| **Alt+R** | Resets the chart view |
| **Alt+I** | Opens indicators |
| **Alt+O** | Object Tree |
| **Alt+A** | Toggles auto patterns |
| **Alt+M** | Magnet |
| **Alt+P** | Paper trading panel |
| **Alt+[** / **Alt+]** | Previous/next watchlist stock |

## Troubleshooting

- **Windows says the app is unrecognised.** The installer is not code-signed yet. Choose **More info → Run anyway**.
- **Charts and lists are empty.** No sync has finished yet. Set a provider in **Settings → Data provider**, then choose
  **Sync now** in the status bar.
- **The Sectors tab says there is no sector data.** Yahoo Finance has none; switch to EODHD or enable Arthara's
  classification.
- **Activation says the order was not found.** Check that the email is the one you paid with and that the order ID
  matches your Lynk.id receipt exactly. If you just paid, wait a minute. If it still fails, choose **Contact support** in
  **Settings → Pro Research**.
- **Backtest is still empty after activation.** Open the **Backtest** tab once while online, wait for **Installing Pro
  Research…**, and let the first build finish.
- **Patterns look wrong after changing thresholds.** **Settings → Pattern cache → Rebuild pattern cache** scans again.

## About the source

Chartwizard's core is open source under Apache-2.0:
[github.com/anggakawa/chartwizard](https://github.com/anggakawa/chartwizard). Pro Research is a separate add-on; the
boundary is documented in
[OPEN_CORE_BOUNDARY.md](https://github.com/anggakawa/chartwizard/blob/main/OPEN_CORE_BOUNDARY.md).

Chartwizard is charting software, not investment advice.
