# System & Frontend Architecture (`ARCHITECTURE.md`)

### 1. Arsitektur Tingkat Tinggi
Aplikasi dibangun menggunakan arsitektur **Client-Interactive Static Site (SSG)** berbasis Next.js App Router. Seluruh data konten budaya, metadata foto Unsplash, dan konfigurasi jendela disimpan sebagai modul TypeScript terstruktur sehingga tidak bergantung pada API eksternal saat runtime.

### 2. Struktur Direktori
```text
src/
├── app/
│   ├── layout.tsx          # Root layout, Google Fonts (Fraunces + Plus Jakarta Sans), metadata SEO
│   ├── page.tsx            # Entry point utama (mengatur switch Desktop OS vs Mobile App View)
│   ├── privacy-policy/
│   │   └── page.tsx        # Halaman kebijakan privasi & kredit aset Unsplash
│   └── globals.css         # Tailwind v4 theme tokens & custom utility classes
├── components/
│   ├── desktop/
│   │   ├── DesktopCanvas.tsx    # Area kerja utama + siluet SVG Semarang berlapis
│   │   ├── TopPillBar.tsx       # Floating pill navbar + jam WIB live + koordinat
│   │   ├── DesktopIcon.tsx      # Komponen ikon folder/file di desktop
│   │   └── CultureWindow.tsx    # Wrapper jendela draggable + stackable (Motion)
│   ├── mobile/
│   │   ├── MobileStackView.tsx  # Tampilan kartu menumpuk untuk layar < 768px
│   │   └── BottomTabBar.tsx     # Navigasi kapsul bawah khusus mobile
│   ├── widgets/
│   │   ├── PhotoGallery.tsx     # Grid kartu pos Unsplash + Lightbox modal
│   │   ├── WarakExplorer.tsx    # Mini-app interaktif anatomi Warak Ngendog
│   │   └── KamusSemarang.tsx    # Widget kosakata & dialek lokal Semarangan
│   └── ui/
│       └── WindowControls.tsx   # Tombol close, minimize, dan badge nomor kawasan
├── data/
│   ├── regions.ts          # Konten lengkap 01 Kota Lama - 04 Warak Ngendog + URL Unsplash
│   └── credits.ts          # Daftar atribusi fotografer Unsplash
├── store/
│   └── useWindowStore.ts   # State management urutan z-index, openWindows, activeWindowId
└── lib/
    └── utils.ts            # Helper class merging & formatter waktu WIB
```

### 3. Mekanisme Window Stacking (`z-index` Management)
- State `windowStack: WindowId[]` menyimpan urutan jendela yang sedang terbuka dari lapisan terbawah ke teratas (contoh: `['kota-lama', 'pecinan', 'warak']`).
- **Aksi `focusWindow(id)`:** Menghapus `id` dari posisi lama dalam array `windowStack` dan memasukkannya ke indeks paling akhir (`[...filtered, id]`). Nilai `z-index` setiap jendela dihitung secara dinamis berdasarkan `BASE_Z_INDEX + stackIndex`.
- **Aksi `toggleWindow(id)`:** Jika jendela belum terbuka, tambahkan ke akhir array; jika sudah terbuka namun berada di lapisan bawah, panggil `focusWindow(id)`; jika sudah berada di paling atas, minimize atau tutup sesuai interaksi pengguna.

### 4. Strategi Optimasi Gambar (Unsplash)
- Menggunakan `next/image` dengan domain `images.unsplash.com` terdaftar di `next.config.ts`.
- Setiap aset foto menyertakan parameter query terstandar (`?auto=format&fit=crop&w=1200&q=80`) dan data aspek rasio eksplisit untuk mencegah *Cumulative Layout Shift (CLS)*.
