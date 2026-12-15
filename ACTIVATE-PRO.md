# Cara mengaktifkan Chartwizard Pro

Aktivasi Pro bisa lewat **QRIS di dalam app** (bila tersedia, setelah masuk akun) atau lewat **Lynk.id** dengan email
pembayaran dan **Order ID** dari struk. Kamu tidak perlu menunggu email lisensi. [English version below](#english).

## 1. Beli Pro

Buka **Settings → Pro Research** di Chartwizard, lalu pilih salah satu:

- **QRIS**: masuk ke **Settings → Account** dengan kode yang dikirim ke emailmu, lalu pilih **Pay Monthly** atau
  **Pay Yearly** di bagian Pro Research. Pembayaran QRIS terhubung ke akun dan aktif otomatis.
- **Lynk.id**: beli [bulanan](https://lynk.id/codewizard/0j4z82e188gn) atau
  [tahunan](https://lynk.id/codewizard/jr2qg5k48m85), lalu ikuti langkah Order ID di bawah.

Satu lisensi berlaku untuk **2 PC**.

## 2. Cari Order ID di struk Lynk.id

Setelah membayar di Lynk.id, kamu menerima email struk berjudul **"Hi, Thanks for Your Purchase"**. Di bagian
**ORDER SUMMARY**, kode di bawah **REF ID** adalah Order ID kamu.

![Struk Lynk.id: REF ID adalah Order ID](images/lynk-receipt.png)

- Order ID terdiri dari **32 karakter** (huruf a–f dan angka). Di email kodenya terpotong jadi dua baris, tapi itu satu
  kode: salin semuanya **tanpa spasi**.
- Order ID di gambar sengaja disensor. Pakai kode dari struk kamu sendiri.
- **Jangan bagikan Order ID kamu.** Bersama email kamu, kode ini bisa dipakai untuk mengaktifkan lisensimu.

## 3. Aktifkan di Chartwizard

1. Buka Chartwizard, lalu tab **Settings**.
2. Pilih bagian **Pro Research**.
3. Untuk pembelian Lynk.id, isi dua hal:

   ![Settings → Pro Research: email, Order ID, Activate](images/settings-licence.png)

   1. **Email used to pay**: email yang kamu pakai saat membayar di Lynk.id.
   2. **Order ID**: REF ID dari struk.
   3. Pilih **Activate**.

   Untuk QRIS, pembayaran sudah terhubung ke akun; cukup pilih **Refresh** jika statusnya belum berubah.
4. Jika berhasil, baris status berubah menjadi **Pro Research (monthly/yearly) active …** dan tab **Backtest** terbuka.
5. **Buka tab Backtest atau Scanner sekali saat online** dan tunggu **Installing Pro Research…** selesai. Engine riset
   diunduh dan dipasang sendiri; setelah itu fitur Pro berjalan lokal.
6. **Licence key** kamu (`IDXC-…`) sekarang tampil di bagian ini. Pilih **Copy** dan simpan; key ini berguna untuk PC
   kedua.

Baru saja membayar lewat Lynk.id? Tunggu sekitar satu menit sebelum menekan **Activate**, karena pembayaran perlu sampai
ke server lisensi dulu.

## PC kedua

Satu lisensi berlaku untuk **2 PC**. Di PC kedua, isi email dan Order ID yang sama lalu pilih **Activate**. Bisa juga
dengan menempelkan licence key di kolom **Licence key** lalu memilih **Activate with key**.

## Ganti PC (PC ketiga)

Jika kedua slot sudah terpakai, app menampilkan pesan *This licence is active on 2 PCs. Release one to use it here.* dan
daftar PC kamu, lengkap dengan kapan terakhir terlihat (**last seen**). Pilih **Release** pada PC yang sudah tidak
dipakai, dan PC ini langsung aktif menggantikannya.

## Perpanjang

Beli lagi dengan **email yang sama**, lalu buka **Settings → Pro Research** dan pilih **Refresh**. Tanggal **until** akan
bertambah. Kamu tidak perlu aktivasi ulang.

## Install ulang atau Windows baru

Aktifkan lagi dengan email dan Order ID yang sama. Selama PC-nya sama, PC itu tidak memakai slot baru. Data dan lisensi
tetap di `%APPDATA%\idx-chart`.

## Jika muncul pesan error

| Pesan di app | Artinya dan yang perlu dilakukan |
|---|---|
| *No paid order matches that email and order ID…* | Email atau Order ID tidak cocok. Pastikan emailnya sama persis dengan yang dipakai saat membayar, dan Order ID disalin utuh tanpa spasi. Jika baru membayar, tunggu satu menit lalu coba lagi. |
| *This licence is active on 2 PCs. Release one to use it here.* | Kedua slot sudah terpakai. Lihat [Ganti PC](#ganti-pc-pc-ketiga). |
| *Too many attempts. Wait a few minutes and try again.* | Terlalu banyak percobaan. Tunggu beberapa menit. |
| *Can't reach the licence server…* | Periksa koneksi internet, lalu coba lagi. |
| *This licence has been cancelled. Contact support.* | Hubungi support. |
| *Installing Pro Research…* tidak selesai | Pastikan online, lalu buka **Backtest** sekali lagi. Coba **Refresh** di **Settings → Pro Research**. |
| *Backtest is empty* | Build pertama bisa memakan waktu. Biarkan app terbuka sampai **Backtest through …** muncul. |

Masih bermasalah? Pilih **Contact support** di **Settings → Pro Research**.

## Tentang Pro dan open source

Inti Chartwizard open source di bawah Apache-2.0. Pro Research adalah add-on resmi terpisah; lisensimu membayar engine
riset dan fitur analisis, bukan data pasar. Data tetap diunduh dari provider pilihanmu ke PC-mu.

---

## English

### Activating Chartwizard Pro

You can activate Pro with **QRIS inside the app** (when available, after signing in) or with a **Lynk.id** purchase using
the payment email and the **Order ID** from your receipt. You do not need to wait for a licence email.

1. **Buy Pro.** Open **Settings → Pro Research** in Chartwizard:
   - **QRIS**: sign in under **Settings → Account** with the code sent to your email, then choose **Pay Monthly** or
     **Pay Yearly** in Pro Research. QRIS is linked to your account and activates automatically.
   - **Lynk.id**: buy [monthly](https://lynk.id/codewizard/0j4z82e188gn) or
     [yearly](https://lynk.id/codewizard/jr2qg5k48m85), then use the order ID below.

   One licence covers **2 PCs**.

2. **Find your order ID.** Lynk.id emails you a receipt, "Hi, Thanks for Your Purchase". The code under **REF ID** in
   the **ORDER SUMMARY** is your order ID: 32 letters and digits, wrapped over two lines but one code. Copy all of it
   without spaces, and keep it private.

3. **Activate.** In Chartwizard, open **Settings → Pro Research**, enter the **Email used to pay** and the **Order ID**,
   and choose **Activate**. If you've just paid through Lynk.id, wait a minute first. QRIS payments are already tied to
   your account; choose **Refresh** if the status has not changed.

4. **Install the engine.** Open **Backtest** or **Scanner** once while online and wait for **Installing Pro Research…**
   to finish. The research engine downloads and installs itself; after that, Pro runs locally.

5. The status line then reads **Pro Research (monthly/yearly) active …**, and the Backtest tab unlocks. Choose **Copy**
   next to your **Licence key** and keep it.

- **Second PC:** one licence covers 2 PCs. Use the same email and order ID, or the licence key with **Activate with key**.
- **Third PC:** the app lists your PCs; choose **Release** on one you no longer use.
- **Renew:** buy again with the same email, then choose **Refresh** in **Settings → Pro Research**.
- **Reinstall:** activate again with the same email and order ID; the same PC does not use a new seat.
- **Help:** choose **Contact support** in **Settings → Pro Research**.

**About Pro and open source.** Chartwizard's core is Apache-2.0. Pro Research is a separate official add-on; your
licence pays for the research engine and analysis features, not for market data. Data still comes from your chosen
provider to your PC.
