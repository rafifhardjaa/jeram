# Semarang OS

**Kota yang Menumpuk Dirinya.** Sebuah meja kerja digital untuk menjelajahi empat lapisan budaya Kota Semarang: Kota Lama, Pecinan, Kauman, dan Warak Ngendog.

Setiap kawasan tampil sebagai jendela yang bisa digeser, ditumpuk, dan ditutup, seperti berkas yang dibuka di atas meja kerja. Cerita, foto, dan catatan sejarahnya tersusun di dalam jendela itu.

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

Jendela pendukung: **Galeri Foto**, **Peta Lapisan**, dan **Kamus Semarangan**.

## Dua wajah, satu halaman

- **Desktop (mulai 768px):** jendela bisa digeser di dalam kanvas, ditumpuk dengan urutan fokus, diminimalkan ke dock, lalu dibuka lagi. Navbar berbentuk pil melayang menampilkan jam WIB dan koordinat `06°58'S 110°25'E`. Pintasan papan ketik: `1` sampai `4` untuk membuka kawasan, `Esc` untuk menutup lightbox.
- **Ponsel (di bawah 768px):** semua cerita tersusun sebagai kartu vertikal dengan bilah tab di bawah. Tidak ada geser bebas, tidak ada gulir horizontal, dan setiap sasaran sentuh berukuran minimal 44px.

## Teknologi

- Next.js App Router, TypeScript `strict`, Tailwind CSS v4
- Motion (`motion/react`) untuk geser jendela dan transisi
- Lucide React untuk ikon
- `next/image` dengan Unsplash sebagai sumber foto
- Tanpa login, tanpa backend, tanpa basis data. Semua konten statis.

## Aksesibilitas

- Fokus papan ketik terlihat jelas di seluruh kontrol
- Lightbox memindahkan fokus, mengunci fokus di dalam dialog, dan bisa ditutup dengan `Esc`
- Animasi berhenti saat `prefers-reduced-motion: reduce`
- Struktur landmark lengkap dengan satu `h1`, setiap gambar punya teks alternatif berbahasa Indonesia

## Foto

Semua foto berasal dari Unsplash. Nama fotografer, tautan profil, dimensi asli, dan teks alternatifnya tercatat di `src/data/credits.ts` dan ditampilkan di jendela Galeri Foto.

## Struktur

```
src/
├── app/           # layout, halaman utama, kebijakan privasi
├── components/
│   ├── desktop/   # kanvas, jendela, dock, bilah status
│   ├── mobile/    # kartu vertikal dan bilah tab
│   ├── ui/        # potongan antarmuka bersama
│   └── widgets/   # galeri, peta, kamus, warak, lightbox
├── data/          # kawasan, foto, warak, kamus
├── lib/           # util, metrik jendela, hook viewport
├── store/         # state jendela
└── types/
```
