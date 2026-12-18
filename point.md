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
