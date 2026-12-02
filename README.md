# Semarang OS

<p>
  <a href="https://semarang-os.vercel.app"><img alt="Live" src="https://img.shields.io/badge/live-semarang--os.vercel.app-2F7BEA?style=flat-square&logo=vercel&logoColor=white"></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-19.3.0-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="Motion" src="https://img.shields.io/badge/Motion-14.14.0-111111?style=flat-square">
  <img alt="Zustand" src="https://img.shields.io/badge/Zustand-5.1.0-2C2C2C?style=flat-square">
  <img alt="pnpm" src="https://img.shields.io/badge/pnpm-11.25.0-F69220?style=flat-square&logo=pnpm&logoColor=white">
</p>

**Kota yang Menumpuk Dirinya.** Sebuah meja kerja digital untuk menjelajahi empat lapisan budaya Kota Semarang: Kota Lama, Pecinan, Kauman, dan Warak Ngendog.

Setiap kawasan tampil sebagai jendela yang bisa digeser, ditumpuk, dan ditutup, seperti berkas yang dibuka di atas meja kerja. Cerita, foto, dan catatan sejarahnya tersusun di dalam jendela itu.

Situs live: [semarang-os.vercel.app](https://semarang-os.vercel.app)

## Menjalankan

```bash
pnpm install
pnpm dev
```

Buka [http://localhost:3000](http://localhost:3000).

Perintah lain:

```bash
pnpm typecheck   # TypeScript strict
pnpm lint        # ESLint
pnpm build       # build produksi
pnpm start       # jalankan hasil build
```

## Isi

| Jendela | Kawasan | Warna aksen |
| --- | --- | --- |
| `01` | Kota Lama | terakota |
| `02` | Pecinan | marigold |
| `03` | Kauman | sage |
| `04` | Warak Ngendog | teal |

Aplikasi pendukung: **Preview** untuk arsip dua belas foto, **TextEdit** untuk `Cerita Semarang.txt` dan `Kamus Semarangan.txt`, **Peta** untuk lokasi kawasan, **Catatan** untuk catatan pribadi, dan **Pengaturan** untuk tema, wallpaper, serta skala teks.

## Dua wajah, satu halaman

- **Desktop, 768px ke atas:** jendela bisa digeser di dalam kanvas, ditumpuk dengan urutan fokus, diminimalkan ke dock, dimaksimalkan lewat tombol hijau atau klik ganda bilah judul, lalu dibuka lagi. Ikon desktop membuka jendela yang sama dengan sidebar Finder. Dock menampilkan nama aplikasi saat hover.
- **Ponsel, di bawah 768px:** status bar tipis berisi jam WIB, Spotlight, dan pengalih tema. Grid tiga kolom berisi sembilan ikon, dock melayang berisi empat aplikasi utama, dan setiap aplikasi terbuka sebagai sheet layar penuh dengan tombol kembali serta tab kawasan atau dokumen. Tidak ada gulir horizontal.

State `activeRegion`, `activeDoc`, tema, dan catatan dipakai bersama oleh kedua tampilan.

## Pintasan

| Tombol | Aksi |
| --- | --- |
| `Cmd/Ctrl + Space` | Buka atau tutup Spotlight |
| `Cmd/Ctrl + 1` sampai `4` | Buka kawasan 01 sampai 04 |
| `Cmd/Ctrl + N` | Catatan baru |
| `Cmd/Ctrl + ,` | Buka Pengaturan |
| `Cmd/Ctrl + Shift + D` atau `Alt + D` | Ganti tema |
| `Cmd/Ctrl + W` | Tutup jendela aktif |
| `Esc` | Tutup Spotlight, Pusat Kontrol, lightbox, atau jendela aktif |

## Teknologi

- Next.js 16 App Router dengan TypeScript `strict`
- React 19 dan Tailwind CSS v4
- Motion `motion/react` untuk geser jendela, sheet, dan transisi
- Zustand untuk state jendela, catatan, pengaturan, dan UI
- Lucide React untuk ikon
- `next/image` dengan foto Unsplash berformat WebP
- Tanpa login, tanpa backend, tanpa basis data. Semua konten statis dan catatan disimpan di peramban.

## Aksesibilitas

- Fokus papan ketik terlihat jelas di seluruh kontrol
- Spotlight dan lightbox memindahkan fokus serta bisa ditutup dengan `Esc`
- Animasi berhenti saat `prefers-reduced-motion: reduce`
- Setiap gambar punya teks alternatif berbahasa Indonesia
- Tema terang dan gelap sama-sama melewati pemeriksaan axe-core

## Foto

Semua foto berasal dari Unsplash. Nama fotografer, tautan profil, dimensi asli, dan teks alternatifnya tercatat di `src/data/credits.ts` dan ditampilkan di jendela Preview.

## Struktur

```
src/
├── app/           # layout, halaman utama, kebijakan privasi
├── components/
│   ├── desktop/   # kanvas, jendela, dock, menu bar, Spotlight
│   ├── mobile/    # MobileShell: status bar, grid, dock, sheet
│   ├── ui/        # potongan antarmuka bersama
│   └── widgets/   # galeri, peta, cerita, warak, lightbox
├── data/          # kawasan, foto, cerita, warak, kamus, wallpaper
├── lib/           # util, metrik jendela, hook viewport
├── store/         # state jendela, catatan, pengaturan, UI
└── types/
```

## Deploy

Proyek ini dideploy ke Vercel. Setiap push ke `main` memicu build produksi otomatis.
