# Chartwizard

Charting, pattern scanning and market research for the Indonesia Stock Exchange (IDX), in a local-first desktop app for
Windows and Apple Silicon macOS (Beta). The app's core is open source under Apache-2.0; Pro Research is a separate
official add-on.

**[Download the latest version](https://chart.codewizard.id/en/)**: open the page and click **Download for Windows**.

New to the app? Read the [tutorials](TUTORIALS.md).

This repository holds the installers and the public documentation; the app source lives at
[anggakawa/chartwizard](https://github.com/anggakawa/chartwizard).

## Install

1. Run the installer. It is not code-signed yet, so Windows SmartScreen may warn about it: choose **More info → Run
   anyway**.
2. Open **Settings → Data provider**, pick a provider and agree to its data-source notice. EODHD needs your own API
   token. Yahoo Finance needs no token, but it is experimental, free and may break at any time. The first sync then
   downloads the price history.
3. Optional data: **Arthara** for broker summary, exact foreign flow, IDX-IC classification and fundamentals;
   **Invezgo** for broker summary and order flow; **Arthara Live** for live quotes, order book and tape (Rp250,000/month
   paid to Arthara, separate from Pro; direct API plans at [arthara.id/api](https://www.arthara.id/api)); or the local
   live feed for your own script.

**About the data.** Chartwizard downloads prices from the provider you choose straight to your PC, under your own
agreement with that provider. Chartwizard does not sell data and is not affiliated with Yahoo, EODHD, Arthara or Invezgo.
Yahoo Finance is an unofficial source that may stop working at any time without notice.

Needs Windows 10 or 11, 64-bit. Each release lists the installer's SHA-256 so you can check your download:

```powershell
Get-FileHash .\Chartwizard-Setup-<version>.exe -Algorithm SHA256
```

## Free and Pro

The core is free and open source. Pro Research adds the research engine.

| | Free (open core) | Pro Research |
|---|---|---|
| Chart: indicators, drawings, patterns and levels | Yes | Yes |
| Daily and weekly Scanner, every setup | Yes | Yes |
| Screener and sector rotation | Yes | Yes |
| Broker flow with your own data key | Yes | Yes |
| Paper trading and Bar Replay | Yes | Yes |
| CSV export | Yes | Yes |
| Pattern backtest and signal drilldown | | Yes |
| Strategy with stop, target, trailing stop and cost | | Yes |
| 1h/4h intraday Scanner | | Yes |
| Record column in the Scanner | | Yes |

The Pro price pays for Chartwizard's analysis features, not for data: every plan downloads from the provider you choose.
One licence covers 2 PCs.

Buy Pro on Lynk.id: [monthly](https://lynk.id/codewizard/0j4z82e188gn) or
[yearly](https://lynk.id/codewizard/jr2qg5k48m85). Or pay with QRIS on the
[checkout page](https://chart.codewizard.id/en/checkout/) or in the app.

**Activate:** in Chartwizard, open **Settings → Pro Research** and enter the email you paid with and the order ID from
your Lynk.id receipt. If you paid by QRIS, sign in under **Settings → Account** with the same email instead. Open
**Backtest** or **Scanner** once while online to let the app install the research engine. Step by step, with pictures:
[how to activate Pro](ACTIVATE-PRO.md).

## Update

From version 0.3.0, Chartwizard updates itself. It checks for a new version shortly after it starts and every few hours,
downloads it in the background, and shows **Restart now** in the status bar when it is ready. Nothing installs until you
click it. To turn automatic checks off, or to check by hand, open **Settings → Updates**.

On 0.1.0 or 0.2.0? Download [the latest version](https://github.com/anggakawa/chartwizard-releases/releases/latest) and
run it over the old one once; updates come by themselves after that.

Your data and licence stay in `%APPDATA%\idx-chart`, and uninstalling keeps that folder too.

## Open source

- Core app and public tooling: [anggakawa/chartwizard](https://github.com/anggakawa/chartwizard), Apache-2.0.
- Open-core boundary and build flavors: [OPEN_CORE_BOUNDARY.md](https://github.com/anggakawa/chartwizard/blob/main/OPEN_CORE_BOUNDARY.md).
- Add-on authoring: [docs/addons/AUTHORING.md](https://github.com/anggakawa/chartwizard/blob/main/docs/addons/AUTHORING.md).
- The Chartwizard trademark stays with the project; forks must use a different name and icon
  ([TRADEMARK.md](https://github.com/anggakawa/chartwizard/blob/main/TRADEMARK.md)).

---

## Bahasa Indonesia

Charting, scanner pola dan riset pasar BEI/IDX dalam aplikasi desktop local-first untuk Windows dan macOS Apple Silicon
(Beta). Inti aplikasinya open source dengan lisensi Apache-2.0; Pro Research adalah add-on resmi terpisah.

**[Unduh versi terbaru](https://chart.codewizard.id/)**: buka halamannya, klik **Unduh untuk Windows**, lalu jalankan
`Chartwizard-Setup-<versi>.exe`. Jika Windows SmartScreen memperingatkan, pilih **More info → Run anyway**. Panduan
lengkap dalam bahasa Indonesia: [panduan Chartwizard](TUTORIALS-ID.md).

Mulai versi 0.3.0, Chartwizard memperbarui dirinya sendiri: pembaruan diunduh di latar belakang, lalu klik **Restart now**
di bilah status untuk memasangnya. Pengaturannya ada di **Settings → Updates**.

**Gratis:** chart lengkap dengan indikator, drawing dan pola otomatis; scanner harian dan mingguan dengan semua setup;
screener; rotasi sektor; broker flow dengan key sendiri; paper trading; Bar Replay; ekspor CSV; dan MCP.

**Pro Research:** backtest pola, detail sinyal, strategy dengan aturan keluar, scanner intraday 1h/4h, dan kolom
Record di Scanner.

Untuk Pro: beli di Lynk.id ([bulanan](https://lynk.id/codewizard/0j4z82e188gn) atau
[tahunan](https://lynk.id/codewizard/jr2qg5k48m85)), lalu buka **Settings → Pro Research** dan masukkan email pembayaran
serta order ID dari struk. Atau bayar dengan QRIS di [halaman checkout](https://chart.codewizard.id/checkout/) atau di
app, lalu masuk di **Settings → Account** dengan email yang sama. Satu lisensi untuk 2 PC.
Buka **Backtest** atau **Scanner** sekali saat online agar app memasang engine riset. Panduan lengkap dengan gambar:
[cara mengaktifkan Pro](ACTIVATE-PRO.md). Harga Pro membayar fitur analisa Chartwizard, bukan data.

Data live Arthara tersedia lewat add-on **Arthara Live** (Rp250.000/bulan, dibayar ke Arthara, terpisah dari Pro) atau
pakai API key dari plan API Arthara milikmu sendiri; harga plan API langsung ada di
[arthara.id/api](https://www.arthara.id/api).

Tentang data: Chartwizard mengunduh harga dari provider pilihanmu langsung ke PC kamu, di bawah perjanjianmu sendiri
dengan provider itu. Chartwizard tidak menjual data dan tidak berafiliasi dengan Yahoo, EODHD, Arthara maupun Invezgo.
Yahoo Finance adalah sumber tidak resmi: eksperimental, gratis, dan bisa berhenti kapan saja.

Chartwizard adalah perangkat lunak grafik, bukan nasihat investasi. / Chartwizard is charting software, not investment
advice.
