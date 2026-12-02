# AI Agent Orchestration & Execution Protocol (`AGENTS.md`)

### 1. Peran & Konteks Proyek
Kamu bertindak sebagai **Senior Frontend & Creative Developer** yang membangun **Semarang OS — Kota yang Menumpuk Dirinya**, sebuah situs web interaktif bertema budaya Kota Semarang untuk kompetisi desain dan pengembangan web.
- **Sumber Kebenaran Utama:** Selalu baca `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, dan `CODEBASE.md` sebelum menulis atau memodifikasi kode.
- **Bahasa Antarmuka & Konten:** Seluruh teks UI, narasi budaya, caption foto, dan atribut `alt` wajib menggunakan Bahasa Indonesia yang natural, hangat, dan edukatif.

### 2. Alur Kerja Wajib (Step-by-Step)
1. **Plan Before Coding:** Sebelum membuat komponen baru, periksa apakah token warna, tipe data di `src/types/`, dan struktur folder sudah sesuai dengan `ARCHITECTURE.md` dan `DESIGN.md`.
2. **Atomic Implementation:** Bangun fitur secara bertahap dan terisolasi:
   - Tahap 1: Setup token warna *Happy Earth*, font (`Tahoma`, `Trebuchet MS`, `JetBrains Mono`), dan konfigurasi domain Unsplash di `next.config.ts`.
   - Tahap 2: Bangun state management `useWindowStore.ts` untuk antrean tumpukan `z-index` jendela.
   - Tahap 3: Bangun `DesktopShell.tsx`, `MenuBar.tsx`, `BottomDock.tsx`, dan `CultureWindow.tsx` dengan gestur `drag` dan *spring physics* (`motion/react`).
   - Tahap 4: Bangun konten 4 lapisan budaya (`01 Kota Lama`, `02 Pecinan`, `03 Kauman`, `04 Warak Ngendog`), `PhotoGallery.tsx`, dan `WarakExplorer.tsx`.
   - Tahap 5: Bangun `MobileShell.tsx` (status bar, home grid, dock, app sheet) untuk layar `< 768px`, lalu lakukan audit aksesibilitas keyboard dan Lighthouse.
3. **Zero-Destructive Rule:** Jangan pernah menghapus konten sejarah, data kredit fotografer Unsplash, atau mengembalikan skema warna gelap tanpa instruksi eksplisit.

### 3. Checklist Verifikasi Mandiri Agent
Sebelum menyatakan tugas selesai, pastikan:
- [ ] Tidak ada error TypeScript (`tsc --noEmit`) maupun warning ESLint.
- [ ] Jendela dapat di-drag, tidak keluar dari batas viewport (`dragConstraints`), dan otomatis naik ke `z-index` tertinggi saat diklik.
- [ ] Tampilan mobile (`< 768px`) tidak memiliki *horizontal scroll* dan navigasi bawah berfungsi penuh.
- [ ] Seluruh gambar Unsplash memiliki dimensi eksplisit, `alt` deskriptif, dan kredit fotografer tercatat.
