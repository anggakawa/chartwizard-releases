# Panduan Chartwizard

Panduan singkat untuk setiap bagian aplikasi. Label **tebal** adalah yang kamu lihat di layar.

## 1. Mulai pertama: ambil data

Chartwizard menyimpan data pasar di PC kamu, jadi perlu satu kali sinkronisasi sebelum grafiknya terisi.

1. Buka **Settings → Data provider**.
2. Pilih penyedia data, lalu setujui pemberitahuan sumber datanya. Pemberitahuan ini muncul sekali per penyedia;
   sebelum kamu setuju, Chartwizard tidak mengunduh apa pun darinya. Data diambil dari penyedia itu ke PC kamu, di bawah
   perjanjianmu sendiri dengan penyedia tersebut. Chartwizard tidak menjual data dan tidak berafiliasi dengan Yahoo,
   EODHD, Arthara maupun Invezgo.
   - **Yahoo Finance** tidak perlu token, tetapi **eksperimental, gratis, dan bisa putus**: sumber tidak resmi yang
     bisa berubah atau berhenti kapan saja. Memilihnya langsung memulai sinkronisasi. Yahoo tidak menyediakan data sektor.
   - **EODHD** memakai API token milikmu sendiri. Tempel token di **EODHD API token** lalu pilih **Save**; menyimpan
     token langsung memulai sinkronisasi. Token disimpan terenkripsi di PC kamu.
3. Tunggu sinkronisasi pertama selesai. Bilah status di bagian bawah menampilkan progres dan hasilnya.

Setelah itu aplikasi menyinkronkan data sendiri setiap hari kerja setelah pasar tutup, pukul 17:00 WIB kecuali kamu
mengubahnya di **Settings → Auto-sync**. Untuk menyinkronkan sekarang, pilih **Sync now** di bilah status bawah.
**Sync now** saat jam bursa juga menambahkan bar live hari ini (tertunda sekitar 15 menit), yang digambar berongga
di grafik.

Data lain bersifat opsional dan memakai key milikmu sendiri: **Arthara** untuk broker summary, foreign flow exact,
klasifikasi IDX-IC dan fundamental; **Invezgo** untuk broker summary dan order flow; **Arthara Live** untuk quote,
order book dan tape live; serta **Local live feed** untuk data yang kamu kirim sendiri dari skrip ke `127.0.0.1`.

## 2. Membaca grafik

1. Buka tab **Chart**. Tab ini dibuka di indeks IHSG (`JKSE.INDX`).
2. Ketik kode atau nama perusahaan di kotak pencarian di atas, lalu tekan **Enter** atau klik salah satu hasil.
   **Esc** mengosongkan kotak pencarian.
3. Pilih **1D** untuk bar harian, **1W** untuk bar mingguan, atau timeframe intraday **1m, 5m, 15m, 30m, 1h, 4h**
   dengan Yahoo Finance sebagai penyedia data.
4. Scroll untuk memperbesar dan seret untuk bergerak di sepanjang riwayat. **Alt+R** mengembalikan tampilan.

Grafik punya tiga panel utama: harga, volume dan RSI (dengan garis putus-putus di 70/30). Legenda di kiri atas
mengikuti mouse dan menampilkan open, high, low, close, perubahan, volume dan RSI untuk bar tersebut.

**Pola.** Chartwizard menemukan pola sendiri dan menggambarnya di panel harga. Toolbar mengatur pola mana yang tampil:

- **Classic**, **S/R**, **Candles** dan **Divergence** menyalakan atau mematikan setiap jenis pola.
- **Recent** menampilkan pola yang berakhir dalam 120 bar terakhir, dan **All** menampilkan semua pola di seluruh
  riwayat.
- **Score ≥** menyembunyikan pola di bawah skor tertentu (0 sampai 1).
- **Reversal + conf.** hanya menampilkan pola pembalikan yang sudah terkonfirmasi.
- **Unusual vol** menandai bar yang volumenya 2,5× rata-rata 20 hari: oranye untuk absorpsi (badan candle kecil),
  biru untuk penutupan kuat.
- **Adjusted** menampilkan harga yang disesuaikan dengan stock split dan dividen (aktif secara bawaan).

Daftar **Patterns** di kanan menampilkan status setiap pola, tanggal berakhirnya, skor, level **Target** dan
**Invalid.**. Klik salah satu untuk memperbesar grafik ke pola itu. Dengan Pro, daftar ini juga menampilkan **Record**:
win rate 20 hari dan jumlah sinyal masa lalu untuk pola tersebut.

**Watchlist.** Pilih **+** di sebelah **Watchlist** untuk menambahkan saham yang sedang dibuka, lalu klik entrinya untuk
membukanya lagi. Baris watchlist menampilkan harga dan sparkline; dengan data live, harga dan tekanan order book ikut
diperbarui.

**Tema.** Klik tombol palet di kanan atas, atau buka **Settings → Appearance**, untuk mengganti warna aplikasi:
**Midnight** (tampilan gelap bawaan), **High contrast**, **Daylight** (putih), **Washi** (warna Jepang yang lembut),
**Sakura** (pastel) dan **Colorblind** (biru naik, oranye turun). Di bawah daftar tema, **Candle outline** memberi garis
tepi hitam **Thin** atau **Bold** di setiap candle. Keduanya langsung berlaku dan tetap tersimpan.

## 3. Indikator, drawing dan workspace

**Indikator.** Pilih **Indicators** di toolbar grafik, cari berdasarkan nama, atau telusuri kategori **Moving
averages**, **Trend**, **Volatility**, **Momentum**, **Volume** dan **Fibonacci**. Klik indikator untuk menambahkannya;
dialognya tetap terbuka, jadi kamu bisa menambah beberapa sekaligus.

Indikator yang tersedia antara lain moving average (simple, exponential, multiple dan volume-weighted), Supertrend, DMI,
Bollinger Bands, Donchian Channels, ATR, MACD, Stochastic, OBV, Accumulation/Distribution, Chaikin Money Flow, MFI,
Anchored VWAP, Auto Fib Retracement, Auto Fib Extension, Golden Pocket, Hull MA, Ichimoku, Parabolic SAR, Pivot Points,
Keltner Channels, Stochastic RSI, CCI, Williams %R, ROC dan VWAP Bands.

Setiap indikator mendapat satu baris di legenda dengan tiga tombol: **Show/Hide**, **Settings** (input dan tab
**Style** untuk warna, ketebalan dan gaya garis) dan **Remove**. **Defaults** mengembalikan pengaturan awal. Indikator
pilihanmu diingat saat aplikasi dibuka lagi.

**Drawing.** Alat gambar ada di tepi kiri grafik: trend line, ray, horizontal line/ray, fib retracement, trend-based fib
extension, rectangle, price range, parallel channel, SMC order block/zone, long position dan short position.
**Magnet** menempelkan titik ke open/high/low/close terdekat. **Delete** atau **Backspace** menghapus gambar yang
dipilih; **Esc** membatalkan. **Hide drawings** menyembunyikan tanpa menghapus, dan **Remove all drawings** menghapus
semua gambar di saham itu setelah konfirmasi. Gambar disimpan terpisah untuk setiap saham.

**Workspace.** Tombol layout membuka **1, 2 atau 4 chart**; tiap panel bisa punya simbol dan timeframe sendiri.
**Compare** menambahkan simbol pembanding dengan skala persen. **Ctrl+K** membuka command palette. **Alt+O** membuka
Object Tree untuk mengunci atau menyembunyikan drawing. **Replay** memulai Bar Replay, dan **Trade** membuka panel paper
trading.

## 4. Mencari setup dengan Scanner

Scanner menampilkan semua pola yang sedang aktif di seluruh pasar yang datanya tersimpan.

1. Buka tab **Scanner** dan pilih **Timeframe** (**1D**, **1W**, atau **1h/4h** dengan Pro dan Yahoo Finance).
2. Persempit daftarnya:
   - **Kind**, **Bias** (Bullish, Bearish, Neutral) dan **Status** (Forming, Confirmed, Breakout, Failed).
   - **Patterns**: centang pola tertentu untuk hanya menampilkan pola itu.
   - **Min score**, **Confluence**, **Trend**, **Zone**, **Trendlines**, **Min R:R**, **Vol vs 20d** dan
     **Avg value 20d**.
   - **Rules**: tambahkan aturan teknikal seperti harga di atas SMA 20 atau rasio volume.
3. Gunakan **Presets** seperti **Trend Breakouts**, **Uptrend Pullbacks**, **Squeeze**, **Volume Spikes** atau
   **Bearish Breakdowns**, lalu simpan preset sendiri.
4. Klik judul kolom untuk mengurutkan, klik baris untuk membuka chart, atau aktifkan **Preview** untuk melihat chart di
   samping tabel. **↑/↓** berpindah baris, **W** menambahkan ke watchlist, **Enter** membuka chart.
5. **Copy tickers** menyalin kode yang terlihat; **Export CSV** menyimpan daftar sebagai spreadsheet.

Scanner harian dan mingguan gratis dan lengkap untuk semua pengguna. Dengan Pro, kolom **Record** menampilkan win rate
20 hari dan jumlah sinyal masa lalu, dan scanner **1h/4h** memindai saham IDX yang lolos ambang nilai transaksi.

## 5. Menyaring saham dengan Screener

Screener menyaring setiap saham berdasarkan harga, return, tren, volume dan fundamental. Fitur ini gratis.

1. Buka tab **Screener** dan pilih screen siap pakai di **Preset**, misalnya **Most Active**, **Top Gainers**,
   **Top Losers**, **Unusual Volume**, **Near 52-Week High**, **Low P/E** atau **High Dividend Yield**.
2. Untuk membuat screen sendiri, pilih **Create screener**, atau **Edit** pada sebuah preset:
   - Beri **Name** dan **Description**.
   - Di **Filters**, pilih **Add filter** (atau **Add Ratio vs Ratio**), pilih metrik, pilih **at least** atau
     **at most**, lalu isi nilainya. Saham harus lolos semua filter.
3. Pilih **Metrics** untuk memilih kolom, dan klik judul kolom untuk mengurutkan.
4. Pilih **Save as new** untuk menyimpan screen-mu; screen itu lalu muncul di **Saved**. **Save** memperbarui screen
   yang sudah disimpan.
5. Klik satu baris untuk membuka sahamnya di tab Chart. **Export** menyimpan hasilnya sebagai CSV.

## 6. Mengikuti rotasi sektor

Tab **Sectors** menunjukkan sektor mana yang menguat atau melemah dibanding IHSG. Fitur ini gratis, tetapi butuh data
sektor: EODHD menyediakannya, atau Arthara menyediakan klasifikasi IDX-IC. Yahoo Finance tidak.

1. Buka tab **Sectors**. Pilih **Daily** atau **Weekly** untuk grafiknya, dan level **Liquidity ≥** untuk menyingkirkan
   saham yang jarang diperdagangkan. Pilih **Sector**, **Subsector** atau **Industry** untuk level pengelompokan.
2. Baca grafiknya (relative rotation graph). Setiap sektor berada di salah satu dari empat kuadran:
   - **Leading**: lebih kuat dari IHSG dan masih menguat.
   - **Weakening**: lebih kuat dari IHSG tapi momentumnya melemah.
   - **Lagging**: lebih lemah dari IHSG dan masih melemah.
   - **Improving**: lebih lemah dari IHSG tapi momentumnya menguat.

   Sektor cenderung berputar searah jarum jam melewati kuadran-kuadran ini. **How to read this** menjelaskannya di dalam
   aplikasi.
3. Tabel di kanan punya dua tampilan: **Rotation** (kuadran, kekuatan terhadap pasar dan momentum) dan **Returns**
   (return 1D sampai 1Y, **Absolute** atau **vs IHSG**).
4. Klik sebuah sektor di grafik atau di tabel untuk menampilkan saham-sahamnya, beserta return, kekuatan terhadap IHSG
   dan sektornya, serta bobotnya. Klik sebuah saham untuk membuka grafiknya.

## 7. Broker flow dan data live

Tab **Broker flow** menunjukkan siapa yang membeli dan menjual, dan ke mana sebuah broker berpindah. Tab ini gratis;
datanya berasal dari key **Arthara** atau **Invezgo** milikmu, atau dari add-on **Arthara Live**.

- **Stocks**: daftar saham dengan broker pembeli dan penjual teratas, net value, dan perubahan posisi.
- **Brokers**: daftar broker dan saham yang sedang mereka tinggalkan atau masuki.
- **Stock**: satu saham dengan broker summary per hari, dibagi lokal dan asing.
- **Broker**: laporan satu broker, termasuk posisi yang masih ditahan.

Dengan **Arthara**, panel **Brokers** di samping chart menampilkan broker summary, dan pane **Net Foreign** menampilkan
arus asing exact. Angka yang masih berupa estimasi dari idx.co.id ditandai `≈`.

**Data live.** **Arthara Live** (add-on terpisah, Rp250.000/bulan dibayar ke Arthara; biaya metode pembayaran terpisah)
menambahkan quote, order book, tape dan radar live tanpa perlu API key. Kalau kamu sudah punya plan API Arthara sendiri,
masukkan API key-mu di **Settings → Arthara**; harga plan API langsung ada di
[arthara.id/api](https://www.arthara.id/api). **Local live feed** menerima quote, order book dan alert dari skripmu
sendiri lewat `127.0.0.1` dengan header `X-Bridge-Token`. Chartwizard tidak terhubung ke broker dan tidak meneruskan
data itu ke mana pun.

## 8. Paper trading dan Bar Replay

Paper trading gratis untuk semua pengguna. Wallet IDR dan USD terpisah, saldo awal Rp100.000.000 dan $10.000, dan
semuanya tersimpan di SQLite.

1. Pilih **Trade** di toolbar chart untuk membuka **Order panel**.
2. Pilih **Market**, **Limit** atau **Stop**, lalu tentukan ukuran: **IDR**, **Lots**, **% equity** atau **Risk**.
   Isi **Stop loss** dan **Take profit** secara opsional, atau gunakan **Use 2%** / **Use 5%**.
3. Pilih **Buy** atau **Sell**. Posisi muncul di chart dengan garis SL/TP yang bisa digeser; order pending juga bisa
   diubah atau dibatalkan dari chart.
4. Tab **Positions**, **Orders** dan **History** merangkum portfolio. Di **History** kamu bisa mengekspor transaksi
   sebagai CSV.

**Bar Replay.** Pilih **Replay** di toolbar, klik candle historis untuk memotong chart, lalu step atau play
(`0.5×`–`4×`). Tidak ada lookahead: candle setelah titik potong tidak terlihat. Kamu bisa trading di wallet replay
terpisah dan melihat ringkasan performa dibanding Buy & Hold di akhir sesi.

## 9. Backtest dan strategy (Pro Research)

Backtest adalah bagian dari **Pro Research**, add-on resmi yang diunduh dan dipasang sendiri oleh app setelah
lisensi Pro aktif. Buka **Backtest** atau **Scanner** sekali saat online; app menampilkan **Installing Pro Research…**
sebentar, lalu fitur ini aktif.

**Backtest.** Tab **Backtest** menampilkan riwayat sinyal setiap pola di IDX: jumlah sinyal, win rate, return, dan
seberapa sering target tercapai, dihitung dengan ambang mesin yang sedang dipakai. Klik satu baris untuk melihat
**signal drilldown**: daftar sinyal masa lalu, tanggal, hasil, dan chart-nya. Backtest dibangun ulang setelah rescan atau
setelah ambang mesin berubah (sekitar 25 menit untuk seluruh pasar).

**Strategy.** Pilih **Exit rules** untuk mengubah sinyal yang sama menjadi transaksi dengan aturan keluar: **Stop**,
**Target**, **Trailing stop**, **Maximum hold** dan **Cost**. Hasilnya menampilkan win rate, average win/loss, profit
factor, expectancy, dan bagaimana setiap trade berakhir. Mengubah aturan keluar menghitung ulang tanpa rebuild.

**Record di Scanner.** Dengan Pro, setiap baris Scanner menampilkan **Record** 20 hari: win rate dan jumlah sinyal masa
lalu untuk pola dan saham tersebut. Klik untuk membuka detail backtest.

Backtest menjelaskan apa yang dilakukan sinyal masa lalu. Itu bukan prediksi untuk sinyal berikutnya.

## 10. Agen AI dengan MCP

Dengan MCP, Claude Desktop dan Claude Code bisa membaca data Chartwizard lewat pipa lokal. Fitur ini **off secara
bawaan** dan hanya hidup selama Chartwizard terbuka.

1. Buka **Settings → AI agents (MCP)**.
2. Nyalakan **Allow AI agents to read Chartwizard data and change the engine thresholds**.
3. Salin konfigurasi yang ditampilkan app:
   - **Claude Desktop**: tempel JSON ke `claude_desktop_config.json`, lalu restart Claude Desktop.
   - **Claude Code**: jalankan perintah `claude mcp add chartwizard …` sekali di terminal.
4. Tanyakan hal seperti “chart ARNB hari ini”, “setup apa yang aktif di scanner”, atau “bandingkan win rate double bottom
   dan ascending triangle”.

Lima belas tool MCP mencakup status, daftar ticker, watchlist, katalog indikator, data chart (CSV), gambar chart,
scanner, daftar screen, menjalankan screen, sektor, ambang mesin, backtest, strategy, dan broker flow. Tool inti gratis;
`get_backtest`, `run_strategy` dan `set_engine_settings` membutuhkan Pro Research.

Agen tidak bisa sync atau mengubah watchlist. Satu-satunya yang bisa diubah adalah ambang mesin
(`set_engine_settings`), yang memicu rescan dan rebuild backtest. Yang dibaca agen dikirim ke provider AI agen itu.

## 11. Mengaktifkan Pro

Panduan langkah demi langkah dengan gambar ada di [cara mengaktifkan Pro](ACTIVATE-PRO.md).

1. Beli Pro di Lynk.id: [bulanan](https://lynk.id/codewizard/0j4z82e188gn) atau
   [tahunan](https://lynk.id/codewizard/jr2qg5k48m85), atau bayar dengan **QRIS** di
   [halaman checkout](https://chart.codewizard.id/checkout/) atau di app.
2. Di Chartwizard, buka **Settings → Pro Research**.
3. Untuk pembelian Lynk.id, isi **Email used to pay** dan **Order ID** dari struk Lynk.id, lalu pilih **Activate**.
   Untuk QRIS, masuk di **Settings → Account** dengan email yang kamu pakai saat membayar.
4. Untuk pembelian Lynk.id, bagian ini lalu menampilkan **Licence key** kamu. Pilih **Copy** dan simpan.

**PC kedua.** Satu lisensi berlaku untuk 2 PC. Di PC kedua, isi email dan Order ID yang sama, atau tempel licence key di
**Licence key** lalu pilih **Activate with key**. Bayar lewat QRIS? Cukup masuk dengan email yang sama.

**PC ketiga.** Jika kedua slot sudah terpakai, aplikasi menampilkan daftar PC kamu beserta kapan terakhir terlihat.
Pilih **Release** pada PC yang sudah tidak dipakai untuk mengosongkan slotnya. Untuk pembelian QRIS,
[hubungi kami](https://chart.codewizard.id/kontak/).

**Perpanjang.** Beli lagi dengan email yang sama, lalu pilih **Refresh** di **Settings → Pro Research**. Untuk QRIS, pilih
**Refresh entitlements** di **Settings → Account**.

## 12. Mencadangkan dan memulihkan data

- **Settings → Database → Back up…** menyimpan salinan datamu di tempat yang kamu pilih.
- **Restore…** mengganti data dengan cadangan yang kamu pilih, lalu aplikasi dimulai ulang.
- Backup harian otomatis disimpan di folder `backups\`, tiga salinan terbaru.

Datamu ada di `%APPDATA%\idx-chart`. Uninstall tidak menghapusnya, jadi memasang ulang melanjutkan dari data yang sama.

## Pintasan keyboard

| Tombol | Fungsi |
|---|---|
| **Ctrl+K** | Command palette |
| **Enter** | Di kotak pencarian, membuka saham. Di tabel, membuka baris. |
| **Esc** | Membatalkan gambar, kembali ke kursor, mengosongkan pencarian atau menutup dialog |
| **Delete** / **Backspace** | Menghapus gambar yang dipilih |
| **Alt+R** | Mengembalikan tampilan grafik |
| **Alt+I** | Membuka indikator |
| **Alt+O** | Object Tree |
| **Alt+A** | Menyalakan atau mematikan pola otomatis |
| **Alt+M** | Magnet |
| **Alt+P** | Panel paper trading |
| **Alt+[** / **Alt+]** | Watchlist sebelumnya/berikutnya |

## Mengatasi masalah

- **Windows bilang aplikasinya tidak dikenal.** Installer belum ditandatangani secara digital. Pilih **More info →
  Run anyway**.
- **Grafik dan daftar kosong.** Belum ada sinkronisasi yang selesai. Atur penyedia data di **Settings → Data provider**,
  lalu pilih **Sync now** di bilah status.
- **Tab Sectors bilang tidak ada data sektor.** Yahoo Finance tidak menyediakannya; ganti ke EODHD atau pasang
  klasifikasi Arthara.
- **Aktivasi bilang order tidak ditemukan.** Pastikan emailnya sama dengan yang dipakai saat membayar dan Order ID-nya
  sama persis dengan struk Lynk.id. Jika baru saja membayar, tunggu satu menit. Jika masih gagal, pilih
  **Contact support** di **Settings → Pro Research**.
- **Backtest masih kosong setelah aktivasi.** Buka tab **Backtest** sekali saat online dan tunggu **Installing Pro
  Research…** selesai, lalu biarkan build pertama berjalan.
- **Pola terlihat salah setelah mengubah ambang batas.** **Settings → Pattern cache → Rebuild pattern cache** memindai
  ulang.

## Tentang kode sumber

Inti Chartwizard open source di bawah Apache-2.0:
[github.com/anggakawa/chartwizard](https://github.com/anggakawa/chartwizard). Pro Research adalah add-on terpisah;
batasnya dijelaskan di
[OPEN_CORE_BOUNDARY.md](https://github.com/anggakawa/chartwizard/blob/main/OPEN_CORE_BOUNDARY.md).

Chartwizard adalah perangkat lunak grafik, bukan nasihat investasi.
