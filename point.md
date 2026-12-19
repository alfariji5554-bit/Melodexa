# Catatan diskusi Melodexa (point.md)

Update terakhir: 2026-12-19

## Permintaan user
- Rename Sonara -> Melodexa (full), kredit "Powered by Melodexa"
- Pengaturan Komunitas: WhatsApp dikosongkan, TikTok @thisisgntng, Telegram @alfaxone1
- Library animasi: GSAP, Lenis, Motion; transisi lirik, blur lirik, highlight stabilo; ikon tanpa emoji
- Visualizer audio (tafsiran dari "STREAMING AUDIO CV", perlu dikonfirmasi)
- Tema baru + neobrutalism halus, tema lama tetap
- Navbar pil mengambang, bisa digeser, untuk semua tema (liquid glass tidak diubah)
- Poles tombol dan banner, web smooth, API tidak diubah

## Selesai
- Rename di source, README, LICENSE, metadata; folder app/api tidak disentuh (User-Agent lirik masih "SonoraMusicWeb")
- Key localStorage baru melodexa_* dengan migrasi otomatis dari sonora_*
- Komunitas: WA kosong (tanpa tautan), TikTok, Telegram; footer "Powered by Melodexa"
- 6 aksen baru (Ocean, Sunset, Lime, Indigo, Sakura, Graphite) = total 11
- Gaya antarmuka baru di Pengaturan: Material, Neobrutalism, Paper (html[data-ui])
- Navbar default jadi pil mengambang, lensa bisa digeser (kelas dock-pill, dock-lens)
- Lenis smooth scroll (SmoothScroll.tsx), transisi halaman GSAP (PageTransition.tsx)
- Lirik: transisi + blur GSAP, mode baru MARKER (stabilo)
- AudioVisualizer canvas di Now Playing (spektrum prosedural, bukan FFT asli karena audio dari iframe YouTube)
- Emoji dibersihkan, tsc/eslint/test lolos, next build lolos (font Google distub saat uji lokal)

## Catatan
- Build lokal di sandbox gagal ambil Google Fonts; di Vercel normal
- LICENSE masih menyebut "SANN404 FORUM GROUP" sebagai pemegang hak cipta
- URL git clone di README masih repo sannnproject (diganti nama saja)

## Putaran 2 (2026-12-19 siang)
Permintaan: fitur Equalizer, Recap, Streak (animasi bagus); Now Playing diperbagus + lirik langsung sinkron; Liquid Glass default; lirik terbaca + berhias; hapus Melodexa/gear/Dynamic Island dari atas beranda; navbar Home | Search | Library | You; pengaturan ringkas di You + Info Melodexa; hapus tema default (default Light + Paper + Liquid Glass); tambah library animasi.
Selesai sejauh ini:
- Default baru: tema Light, gaya Paper, dock Liquid Glass (gaya Material dihapus, data lama dimigrasi sekali)
- Tab You (YouView.tsx): Streak, Recap, Equalizer, pengaturan cepat, Explore, Semua pengaturan, About Melodexa
- Streak (lib/metrolist/streak.ts + test, StreakCard.tsx), Recap baru (RecapReel.tsx, autoplay, NumberFlow, confetti), Equalizer dengan kurva animasi (EqCurve.tsx)
- Cache lirik + prefetch lagu berikutnya
- Library baru: @number-flow/react, canvas-confetti
- Foto referensi Now Playing tidak terkirim di chat (hanya zip), desain mengikuti tafsiran sendiri
Belum: redesain Now Playing, hiasan lirik, build + uji

### Putaran 2 – Selesai
- Now Playing: artwork dengan bayangan ambient dari cover, animasi masuk, *lyric peek* (baris lirik live di bawah artwork, ketuk untuk buka tab lirik), visualizer tetap ada.
- Lirik: kontras baris non-aktif dinaikkan (terbaca), header berhiasan (garis + ikon kutip), stabilo penanda aktif, sinkron sejak lagu dibuka (cache + prefetch lagu berikutnya).
- Tema default: Light + gaya Paper + dock Liquid Glass; gaya Material dihapus (data lama dimigrasi otomatis).
- Navbar: Home | Search | Library | You. Pengaturan + info Melodexa ada di You; Dynamic Island hanya tampil di You/Pengaturan.
- Fitur baru: Streak, Recap reel (story), Equalizer dengan kurva animasi.
- Pure Black kini benar-benar #000000 di semua gaya.
- Cek: tsc bersih, eslint 0 error, tes 31/31, build lolos (font di-stub di sandbox, layout asli dipulihkan).
- Catatan: foto referensi tidak ikut terkirim (hanya zip); "lirik bettaca" diartikan "lirik terbaca"; LICENSE masih "SANN404 FORUM GROUP" menunggu keputusan.
