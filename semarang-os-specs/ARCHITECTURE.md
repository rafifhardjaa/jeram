# System & Frontend Architecture (`ARCHITECTURE.md`)

### 1. Arsitektur Tingkat Tinggi
Aplikasi dibangun menggunakan arsitektur **Client-Interactive Static Site (SSG)** berbasis Next.js App Router. Seluruh data konten budaya, metadata foto Unsplash, dan konfigurasi jendela disimpan sebagai modul TypeScript terstruktur sehingga tidak bergantung pada API eksternal saat runtime.

### 2. Struktur Direktori
```text
src/
├── app/
│   ├── layout.tsx          # Root layout, font, metadata, skrip tema pra-paint
│   ├── page.tsx            # Switch Desktop Shell (>= 768px) vs Mobile OS Shell
│   ├── privacy-policy/     # Kebijakan privasi & kredit aset Unsplash
│   └── globals.css         # Token tema terang/gelap, utilitas kaca, wallpaper
├── components/
│   ├── desktop/
│   │   ├── DesktopShell.tsx     # Meja kerja + MotionConfig + tumpukan jendela
│   │   ├── MenuBar.tsx          # Menu File/Edit/View/Window/Bantuan, jam, Spotlight
│   │   ├── BottomDock.tsx       # Dock dengan pembesaran berbasis jarak kursor
│   │   ├── DesktopIcons.tsx     # Grid ikon kanan-ke-kiri, bisa diseret dan dirapikan
│   │   ├── CultureWindow.tsx    # Wrapper jendela draggable, stackable, dan maximizable
│   │   ├── WindowContent.tsx    # Router id jendela ke aplikasi yang tepat
│   │   ├── FinderWindow.tsx     # Satu Finder: sidebar, riwayat, cerita, foto, Warak
│   │   ├── TextEditWindow.tsx   # Satu TextEdit dengan tab dan daftar isi
│   │   ├── PreviewWindow.tsx    # Galeri foto dengan filmstrip saat lebar
│   │   ├── NotesWindow.tsx      # Catatan: buat, ubah, hapus, tersimpan lokal
│   │   ├── SettingsWindow.tsx   # Tampilan dan Tentang Semarang OS
│   │   ├── Spotlight.tsx        # Pencarian global dengan navigasi papan ketik
│   │   └── ControlCenter.tsx    # Tema, wallpaper, dan intensitas kaca
│   ├── mobile/
│   │   └── MobileShell.tsx     # Status bar, home grid, dock, dan app sheet < 768px
│   ├── widgets/                 # RegionStory, WarakExplorer, galeri, peta, kamus
│   └── ui/
│       ├── AppIcon.tsx          # Squircle aplikasi, folder, dokumen, foto
│       ├── ThemeSync.tsx        # Menulis tema, blur, dan skala teks ke <html>
│       ├── Wallpaper.tsx        # Wallpaper CSS aktif di desktop dan mobile
│       ├── LiveClock.tsx        # Jam dan tanggal WIB
│       └── WindowControls.tsx   # Tombol tutup dan minimalkan ala macOS
├── data/
│   ├── apps.ts             # Metadata dock dan nama aplikasi per jendela
│   ├── regions.ts          # Konten 01 Kota Lama sampai 04 Warak Ngendog
│   ├── story.ts            # Bab sejarah, intro, dan penutup
│   ├── dictionary.ts       # Kosakata dan contoh percakapan
│   ├── wallpapers.ts       # Pilihan wallpaper
│   └── credits.ts          # Atribusi fotografer Unsplash
├── store/
│   ├── useWindowStore.ts   # Urutan jendela, minimize, foto aktif
│   ├── useSettingsStore.ts # Tema, wallpaper, blur, skala teks (persist)
│   ├── useNotesStore.ts    # Catatan pengguna (persist)
│   └── useUIStore.ts       # Spotlight, Pusat Kontrol, pane Pengaturan
└── lib/
    ├── windows.ts          # Judul, posisi, ukuran, dan ikon tiap jendela
    ├── useHydrated.ts      # Deteksi hidrasi tanpa setState di effect
    └── utils.ts            # Class merging dan formatter waktu WIB
```

### 3. Mekanisme Window Stacking (`z-index` Management)
- `WindowId` adalah aplikasi, bukan kawasan: `finder`, `textedit`, `preview`, `catatan`, `pengaturan`, `peta`. Satu aplikasi hanya punya satu jendela.
- `openWindows: WindowId[]` menyimpan urutan jendela dari lapisan terbawah ke teratas. `minimizedWindows` menyimpan jendela yang disembunyikan tanpa ditutup.
- **`focusWindow(id)`:** memindahkan `id` ke akhir array sehingga jendela naik ke tumpukan teratas. `z-index` dihitung dari `20 + urutan`.
- **`openWindow(id)`:** membuka jendela aplikasi atau memfokuskan yang sudah ada.
- **Finder** menyimpan `activeRegion`, `regionTrail`, dan `regionIndex`. `visitRegion`, `backRegion`, dan `forwardRegion` mengubah isi jendela yang sama tanpa membuka jendela baru.
- **TextEdit** menyimpan `activeDoc` (`sejarah` atau `kamus`) untuk tab dokumen.
- **Tema dan preferensi lain** disimpan terpisah di `useSettingsStore`, sehingga menutup semua jendela tidak menghapus pilihan pengguna.

### 4. Strategi Optimasi Gambar (Unsplash)
- Menggunakan `next/image` dengan domain `images.unsplash.com` terdaftar di `next.config.ts`.
- Setiap aset foto menyertakan parameter query terstandar (`?auto=format&fit=crop&w=1200&q=80`) dan data aspek rasio eksplisit untuk mencegah *Cumulative Layout Shift (CLS)*.
