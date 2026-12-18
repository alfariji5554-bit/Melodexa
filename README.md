# TUTOR.md --- MELODEXA

## Panduan struktur, menjalankan, dan deploy website + API

Santai, ini panduan Melodexa dari awal sampai online. Ikuti urutannya,
jangan loncat-loncat. **Lu nggak perlu VPS, Ubuntu, Nginx, PM2, atau
server sendiri.** Pakai GitHub buat menyimpan source code, lalu Vercel
atau Netlify buat menjalankan website sekaligus API.

------------------------------------------------------------------------

## 1. Melodexa itu apa?

Melodexa adalah website pemutar musik yang dibuat dengan **Next.js 15,
React 19, dan TypeScript**.

Project ini punya dua bagian:

-   **Frontend:** tampilan website, pencarian, library, player, tema,
    lirik, dan navigasi.
-   **Backend API:** endpoint Next.js yang mengambil data musik,
    pencarian, detail, rekomendasi lagu, dan lirik.

Frontend dan API berada dalam satu project Next.js. Jadi kalau deploy ke
Vercel atau Netlify dengan dukungan Next.js, keduanya bisa jalan di
domain yang sama.

------------------------------------------------------------------------

## 2. Struktur folder dan fungsi

Ini struktur project yang ada di ZIP Melodexa:

``` text
Melodexa/
├── app/
│   ├── api/
│   │   └── music/
│   │       ├── detail/
│   │       │   └── route.ts
│   │       ├── home/
│   │       │   └── route.ts
│   │       ├── lyrics/
│   │       │   └── route.ts
│   │       ├── search/
│   │       │   └── route.ts
│   │       └── up-next/
│   │           └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AodPlayerOverlay.tsx
│   ├── ArtworkImage.tsx
│   ├── AudioToolsModals.tsx
│   ├── AudioVisualizer.tsx
│   ├── ChartsView.tsx
│   ├── DetailView.tsx
│   ├── DynamicIsland.tsx
│   ├── DynamicIslandPopup.tsx
│   ├── HomeEditorialSections.tsx
│   ├── HomeView.tsx
│   ├── LibraryView.tsx
│   ├── LiquidGlassSurface.tsx
│   ├── LyricsShareModal.tsx
│   ├── MiniPlayer.tsx
│   ├── MobileNav.tsx
│   ├── MusicProvider.tsx
│   ├── NowPlayingSheet.tsx
│   ├── PageTransition.tsx
│   ├── PlayerBackground.tsx
│   ├── PlayerSlider.tsx
│   ├── PlaylistPickerModal.tsx
│   ├── SearchView.tsx
│   ├── SettingsView.tsx
│   ├── Sidebar.tsx
│   ├── Skeletons.tsx
│   ├── SmoothScroll.tsx
│   ├── StatsView.tsx
│   ├── SyncedLyricsView.tsx
│   └── TrackContextMenu.tsx
├── docs/
│   └── screenshots/
│       ├── aod-desktop.png
│       ├── aod-mobile.png
│       ├── equalizer-desktop.png
│       ├── explore-mobile.png
│       ├── library-mobile.png
│       ├── now-playing-desktop.png
│       ├── now-playing-mobile.png
│       └── stats-mobile.png
├── hooks/
│   └── use-mobile.ts
├── lib/
│   ├── liquid-glass/
│   │   ├── refraction.test.ts
│   │   └── refraction.ts
│   ├── metrolist/
│   │   ├── background.ts
│   │   ├── logic.test.ts
│   │   ├── lyrics.ts
│   │   ├── lyricsEngine.test.ts
│   │   ├── lyricsEngine.ts
│   │   ├── queue.ts
│   │   ├── recommendations.ts
│   │   ├── seed.ts
│   │   ├── statsEngine.test.ts
│   │   ├── statsEngine.ts
│   │   ├── storage.ts
│   │   ├── theme.ts
│   │   └── types.ts
│   ├── server/
│   │   └── ytmusic.ts
│   └── utils.ts
├── public/
│   ├── assets/
│   │   └── aistudio/
│   │       ├── IMG_2147_2a0541fe.jpeg
│   │       ├── IMG_2148_ffa4d7e5.jpeg
│   │       ├── IMG_2149_2f4600e6.jpeg
│   │       ├── IMG_2157_df18be02.jpeg
│   │       ├── IMG_2158_190ccc32.jpeg
│   │       ├── IMG_2159_194ad2f4.jpeg
│   │       ├── IMG_2160_5695fb1c.jpeg
│   │       ├── IMG_2161_6e79cc61.png
│   │       ├── IMG_2162_01bcac7e.png
│   │       ├── Screenshot_20261120-175347_073200a0.jpg
│   │       └── image_9bd37ece.jpg
│   ├── vibes/
│   │   ├── chill.jpg
│   │   ├── electronic.jpg
│   │   ├── hiphop.jpg
│   │   ├── party.jpg
│   │   ├── pop.jpg
│   │   └── rnb.jpg
│   └── favicon.ico
├── .eslintrc.json
├── .gitignore
├── LICENSE
├── README.md
├── bun.lock
├── eslint.config.mjs
├── favicon.ico
├── metadata.json
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── point.md
├── postcss.config.mjs
├── tsconfig.json
└── vercel.json
```

### Fungsi setiap folder

  -----------------------------------------------------------------------
  Folder/file                         Fungsinya
  ----------------------------------- -----------------------------------
  `app/`                              Halaman website dan route API
                                      Next.js.

  `app/page.tsx`                      Halaman utama Melodexa.

  `app/layout.tsx`                    Layout utama, metadata, dan
                                      kerangka halaman.

  `app/globals.css`                   Styling global website.

  `app/api/music/`                    Backend API musik.

  `components/`                       Komponen UI, player, menu, modal,
                                      navigasi, dan animasi.

  `hooks/`                            Custom React hooks, termasuk
                                      deteksi ukuran layar.

  `lib/metrolist/`                    Logika antrean, lirik, rekomendasi,
                                      statistik, penyimpanan, tema, dan
                                      tipe data.

  `lib/liquid-glass/`                 Logika efek refraksi Liquid Glass
                                      beserta test-nya.

  `lib/server/`                       Kode yang berjalan di sisi server
                                      untuk mengambil data musik.

  `public/`                           Gambar, ikon, cover kategori, dan
                                      aset statis.

  `docs/screenshots/`                 Screenshot tampilan untuk
                                      dokumentasi.
  -----------------------------------------------------------------------

### Fungsi file penting di `components/`

  -----------------------------------------------------------------------
  File                                Kegunaan
  ----------------------------------- -----------------------------------
  `MusicProvider.tsx`                 Mengelola state player, lagu aktif,
                                      dan antrean.

  `HomeView.tsx`                      Tampilan halaman beranda.

  `HomeEditorialSections.tsx`         Bagian kurasi/rekomendasi di
                                      beranda.

  `SearchView.tsx`                    Tampilan pencarian musik.

  `ChartsView.tsx`                    Tampilan chart dan jelajah musik.

  `LibraryView.tsx`                   Koleksi/library pengguna.

  `DetailView.tsx`                    Detail lagu, album, artis, atau
                                      playlist.

  `SettingsView.tsx`                  Pengaturan tema dan tampilan.

  `NowPlayingSheet.tsx`               Panel lagu yang sedang diputar.

  `MiniPlayer.tsx`                    Player mini.

  `MobileNav.tsx`                     Navigasi untuk HP.

  `Sidebar.tsx`                       Navigasi samping.

  `SyncedLyricsView.tsx`              Menampilkan lirik tersinkron.

  `LyricsShareModal.tsx`              Modal berbagi lirik.

  `AudioToolsModals.tsx`              Modal alat audio seperti equalizer
                                      dan timer.

  `AudioVisualizer.tsx`               Visualisasi audio pada tampilan
                                      player.

  `AodPlayerOverlay.tsx`              Overlay player bergaya Always-On
                                      Display.

  `DynamicIsland.tsx`                 Elemen Dynamic Island.

  `DynamicIslandPopup.tsx`            Popup kontrol player.

  `LiquidGlassSurface.tsx`            Permukaan/efek Liquid Glass.

  `PlayerBackground.tsx`              Background player.

  `PlayerSlider.tsx`                  Slider progres lagu.

  `ArtworkImage.tsx`                  Menampilkan cover/artwork.

  `PlaylistPickerModal.tsx`           Memilih playlist.

  `TrackContextMenu.tsx`              Menu tindakan pada lagu.

  `Skeletons.tsx`                     Tampilan loading sementara.

  `PageTransition.tsx`                Transisi antarhalaman.

  `SmoothScroll.tsx`                  Efek smooth scrolling.
  -----------------------------------------------------------------------

### Fungsi file konfigurasi

  -----------------------------------------------------------------------
  File                                Fungsinya
  ----------------------------------- -----------------------------------
  `package.json`                      Nama project, dependency, dan
                                      perintah npm.

  `package-lock.json`                 Mengunci versi dependency untuk
                                      npm.

  `bun.lock`                          Lockfile untuk Bun.

  `next.config.ts`                    Konfigurasi Next.js, gambar
                                      eksternal, dan output standalone.

  `vercel.json`                       Konfigurasi deployment Vercel dan
                                      durasi fungsi API.

  `tsconfig.json`                     Pengaturan TypeScript.

  `postcss.config.mjs`                Konfigurasi PostCSS/Tailwind.

  `eslint.config.mjs`                 Konfigurasi pemeriksaan kode
                                      ESLint.

  `.eslintrc.json`                    File konfigurasi ESLint lama yang
                                      masih ada di project.

  `.gitignore`                        Daftar file/folder yang tidak ikut
                                      disimpan Git.

  `next-env.d.ts`                     Deklarasi tipe Next.js.

  `metadata.json`                     Metadata project.

  `favicon.ico`                       Ikon website.

  `README.md`                         Dokumentasi bawaan project.

  `LICENSE`                           Lisensi project.

  `point.md`                          Catatan pengembangan dan perubahan
                                      Melodexa.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 3. API bawaan Melodexa

API sudah ada di dalam folder `app/api/music/`. Lu nggak perlu bikin
server API lain.

  ------------------------------------------------------------------------------------------
  Endpoint                                               Fungsi
  ------------------------------------------------------ -----------------------------------
  `/api/music/home`                                      Mengambil data beranda dan
                                                         rekomendasi.

  `/api/music/search?q=nama-lagu`                        Mencari musik.

  `/api/music/detail?kind=...&id=...`                    Mengambil detail konten berdasarkan
                                                         jenis dan ID.

  `/api/music/up-next?videoId=...`                       Mengambil rekomendasi lagu
                                                         berikutnya.

  `/api/music/lyrics?videoId=...&title=...&artist=...`   Mengambil lirik lagu.
  ------------------------------------------------------------------------------------------

Contoh setelah deploy:

``` text
https://domain-lu.vercel.app/api/music/home
https://domain-lu.vercel.app/api/music/search?q=naruto
```

Ganti domain contoh dengan domain website lu.

### Cara tes API

Setelah website online, buka alamat ini di browser:

``` text
https://domain-lu.vercel.app/api/music/home
```

Kalau keluar respons JSON, endpoint home bisa diakses.

Tes pencarian:

``` text
https://domain-lu.vercel.app/api/music/search?q=naruto
```

Endpoint detail, up-next, dan lyrics butuh parameter yang sesuai dengan
lagu/konten yang diminta. Jangan menguji endpoint itu dengan parameter
kosong lalu menganggap API rusak.

------------------------------------------------------------------------

## 4. Yang perlu disiapkan

Siapkan ini:

1.  File ZIP `Melodexa.zip`.
2.  Akun GitHub: https://github.com/
3.  Akun Vercel: https://vercel.com/ atau Netlify:
    https://www.netlify.com/
4.  Browser HP atau laptop.

**Untuk deploy, lu tidak wajib memasang Node.js di HP/komputer.**
Node.js diperlukan kalau lu mau menjalankan project di perangkat
sendiri. Vercel dan Netlify yang akan melakukan proses build dan
menjalankan website/API di server mereka.

Project ini tidak punya file `.env` wajib untuk konfigurasi dasar.
Jangan isi Environment Variables dengan key asal-asalan.

------------------------------------------------------------------------

## 5. Upload project ke GitHub

GitHub dipakai untuk menyimpan source code dan menghubungkannya ke
Vercel/Netlify.

1.  Buka https://github.com/ lalu login.
2.  Tekan tombol `+` → `New repository`.
3.  Isi nama repository, misalnya `melodexa`.
4.  Pilih Public atau Private.
5.  Tekan `Create repository`.
6.  Pilih `Add file` → `Upload files`.
7.  Ekstrak `Melodexa.zip` terlebih dahulu.
8.  Upload **isi folder project**, bukan ZIP mentahnya.
9.  Pastikan `package.json`, `app/`, `components/`, `lib/`, dan
    `public/` berada di root repository.
10. Tekan `Commit changes`.

Bentuk repository yang benar:

``` text
melodexa/
├── app/
├── components/
├── hooks/
├── lib/
├── public/
├── package.json
├── package-lock.json
└── next.config.ts
```

Jangan sampai jadi begini:

``` text
melodexa/
└── Melodexa/
    └── package.json
```

Kalau `package.json` berada satu folder terlalu dalam, Vercel/Netlify
bisa gagal menemukan project. Kalau memang struktur lu sengaja seperti
itu, Root Directory harus diarahkan ke folder yang berisi
`package.json`.

------------------------------------------------------------------------

## 6. Deploy ke Vercel --- paling gampang

**Vercel bisa menjalankan frontend dan API Next.js dalam satu
deployment.** Jadi nggak perlu VPS atau backend tambahan.

### Langkah-langkah

1.  Buka https://vercel.com/
2.  Login menggunakan GitHub.
3.  Di dashboard, tekan `Add New` → `Project`.
4.  Cari repository `melodexa`.
5.  Tekan `Import`.
6.  Pastikan Framework Preset terdeteksi sebagai **Next.js**.
7.  Pastikan Root Directory mengarah ke folder yang berisi
    `package.json`.
8.  Build Command gunakan `npm run build` atau biarkan pengaturan
    Next.js otomatis.
9.  Biarkan Output Directory mengikuti default Next.js. Jangan paksa
    menjadi folder `out`.
10. Environment Variables kosongkan untuk konfigurasi dasar project ini.
11. Tekan `Deploy`.
12. Tunggu sampai build selesai dan status deployment berhasil.

Kalau berhasil, Vercel memberikan alamat seperti:

``` text
https://melodexa.vercel.app
```

Buka alamat itu. Website Melodexa sudah online.

### API langsung ikut online

API memakai domain yang sama. Contohnya:

``` text
https://melodexa.vercel.app/api/music/home
https://melodexa.vercel.app/api/music/search?q=naruto
```

Lu nggak perlu deploy API satu-satu. Route API di folder
`app/api/music/` akan ikut diproses oleh Next.js.

### Pengaturan Vercel yang benar

  Pengaturan              Isi
  ----------------------- -----------------------------------
  Framework Preset        Next.js
  Root Directory          Folder yang berisi `package.json`
  Build Command           `npm run build`
  Output Directory        Default/otomatis Next.js
  Install Command         Default otomatis
  Environment Variables   Kosong untuk konfigurasi dasar

File `vercel.json` di project sudah mengatur framework Next.js dan batas
durasi fungsi API musik sebesar 25 detik.

------------------------------------------------------------------------

## 7. Deploy ke Netlify

Netlify juga bisa menjalankan Next.js beserta API route menggunakan
dukungan adapter/runtime Next.js. Jangan deploy sebagai website HTML
statis biasa.

### Langkah-langkah

1.  Buka https://www.netlify.com/
2.  Login atau daftar.
3.  Pilih `Add new project` / `Import an existing project`.
4.  Hubungkan akun GitHub.
5.  Pilih repository `melodexa`.
6.  Pastikan Netlify mendeteksi project sebagai Next.js.
7.  Build command isi:

``` bash
npm run build
```

8.  Biarkan pengaturan publish/output directory mengikuti konfigurasi
    Next.js yang disarankan Netlify. Jangan isi `out` untuk deployment
    Next.js server.
9.  Pastikan dukungan Next.js Runtime/adapter Netlify aktif atau
    terpasang otomatis.
10. Environment Variables kosongkan untuk konfigurasi dasar.
11. Tekan `Deploy`.

Kalau berhasil, Netlify memberikan URL seperti:

``` text
https://melodexa-nama-acak.netlify.app
```

### Tes API Netlify

Buka:

``` text
https://melodexa-nama-acak.netlify.app/api/music/home
```

Kalau mengembalikan JSON, API route bisa diakses.

**Ingat:** kalau halaman utama tampil tetapi endpoint API 404/error,
periksa apakah deployment menggunakan Next.js Runtime/adapter. Jangan
mengubah project menjadi static-only.

------------------------------------------------------------------------

## 8. Cara menjalankan di HP atau laptop sendiri (opsional)

Bagian ini hanya kalau lu mau mencoba Melodexa sebelum deploy. Kalau
cuma mau website online lewat Vercel/Netlify, bagian ini boleh dilewati.

Perlu Node.js versi 20 atau lebih baru.

Buka terminal di folder project:

``` bash
cd Melodexa
```

Install dependency:

``` bash
npm install
```

Jalankan mode development:

``` bash
npm run dev
```

Buka browser:

``` text
http://localhost:3000
```

Untuk mode production lokal:

``` bash
npm run build
npm run start
```

Perintah yang tersedia di `package.json`:

  Perintah          Fungsi
  ----------------- -----------------------------------------
  `npm run dev`     Menjalankan mode development.
  `npm run build`   Membuat build production.
  `npm run start`   Menjalankan hasil build production.
  `npm run lint`    Memeriksa kode dengan ESLint.
  `npm run clean`   Membersihkan hasil/cache build Next.js.

Jalankan `npm run build` dulu sebelum `npm run start`.

------------------------------------------------------------------------

## 9. Cara update website setelah online

Kalau project sudah terhubung ke GitHub:

1.  Ubah file yang mau diperbarui.
2.  Upload perubahan ke repository GitHub.
3.  Tekan `Commit changes`.
4.  Vercel/Netlify akan mendeteksi perubahan dan membuat deployment
    baru.
5.  Tunggu deployment selesai.
6.  Refresh website.

Lu nggak perlu upload ulang seluruh project setiap kali mengubah satu
file. Cukup commit perubahan ke branch yang terhubung.

------------------------------------------------------------------------

## 10. Kalau terjadi error

  -----------------------------------------------------------------------
  Masalah                             Yang harus lu cek
  ----------------------------------- -----------------------------------
  `package.json not found`            Pastikan `package.json` ada di Root
                                      Directory repository.

  Build gagal                         Buka Build Logs, cari error pertama
                                      yang muncul.

  Website bisa dibuka tapi API 404    Pastikan deployment memakai Next.js
                                      server/runtime, bukan static
                                      export.

  API mengembalikan error             Cek Function/Runtime Logs dan
                                      endpoint yang dipanggil.

  Data musik tidak muncul             Cek koneksi ke sumber data pihak
                                      ketiga dan log API.

  Cover tidak tampil                  Bisa jadi sumber gambar eksternal
                                      sedang bermasalah atau URL gambar
                                      berubah.

  Update belum terlihat               Pastikan commit masuk ke branch
                                      yang terhubung dan deployment
                                      terbaru sukses.

  Build gagal mengambil Google Fonts  Coba deploy ulang saat koneksi
                                      build normal; cek log untuk
                                      memastikan penyebabnya.
  -----------------------------------------------------------------------

Jangan asal menghapus file konfigurasi kalau build error. Baca pesan
error-nya dulu.

------------------------------------------------------------------------

## 11. Hal penting tentang sumber musik dan pemutaran

-   Project menggunakan package `ytmusic-api` untuk mengambil data
    YouTube Music.
-   Pemutaran menggunakan YouTube IFrame Player API.
-   Lirik diambil melalui sumber layanan lirik yang dipanggil oleh API
    project.
-   Ketersediaan lagu, metadata, cover, dan lirik bergantung pada
    layanan sumbernya.
-   Lagu tertentu bisa tidak tersedia, dibatasi wilayah, berubah, atau
    gagal dimuat.
-   Deploy berhasil bukan berarti semua sumber musik pihak ketiga selalu
    tersedia.
-   Ikuti hak cipta dan ketentuan layanan dari sumber konten.

------------------------------------------------------------------------

## RINGKASAN --- PILIH SALAH SATU

### Mau deploy Vercel?

1.  Ekstrak ZIP.
2.  Upload isi project ke GitHub.
3.  Login Vercel dengan GitHub.
4.  Import repository `melodexa`.
5.  Pastikan preset Next.js.
6.  Tekan Deploy.
7.  Buka URL hasil deployment.
8.  Tes `/api/music/home`.

### Mau deploy Netlify?

1.  Ekstrak ZIP.
2.  Upload isi project ke GitHub.
3.  Login Netlify.
4.  Import repository `melodexa`.
5.  Pastikan Next.js Runtime/adapter aktif.
6.  Build command `npm run build`.
7.  Deploy.
8.  Tes `/api/music/home`.

**Udah, itu aja.** Nggak perlu VPS, nggak perlu Ubuntu, nggak perlu
Nginx, nggak perlu PM2, dan nggak perlu bikin backend API terpisah. Yang
penting project di-deploy sebagai Next.js supaya halaman website dan
API-nya sama-sama jalan.
