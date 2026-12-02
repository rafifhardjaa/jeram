# Design System & Visual Guidelines (`DESIGN.md`)

### 1. Filosofi Visual: "Happy Earth Layered Heritage"
Menggabungkan kehangatan palet warna bumi Nusantara yang cerah dan bersahabat (*Happy Earth*) dengan metafora tumpukan lapisan sejarah (*Layered OS Windows*). Desain menghindari warna gelap yang suram dan menggantinya dengan permukaan kertas hangat, terakota bata, hijau daun sage, dan kuning kunyit yang hidup.

### 2. Palet Warna (Color Tokens)
- **Canvas & Permukaan Dasar:**
  - `--bg-canvas`: `#F6EFE6` (Warm Sand / Kertas Linen Hangat)
  - `--bg-window`: `#FFFDF9` (Cream Paper)
  - `--bg-pill`: `rgba(255, 253, 249, 0.85)` dengan `backdrop-filter: blur(12px)`
  - `--border-subtle`: `#E2D5C3` (Warm Clay Border)
- **Teks & Tipografi:**
  - `--text-primary`: `#261E18` (Deep Espresso Ink — rasio kontras tinggi > 11:1)
  - `--text-secondary`: `#5E5044` (Warm Umber)
- **Aksen Identitas 4 Lapisan Budaya:**
  - **01 Kota Lama (`--accent-terracotta`):** `#D96B43` (Bata Merah Kolonial)
  - **02 Pecinan (`--accent-marigold`):** `#E5A236` (Emas Lampion & Kuliner)
  - **03 Kauman (`--accent-sage`):** `#4B7A63` (Hijau Kubah & Peneduh)
  - **04 Warak Ngendog (`--accent-coral-teal`):** `#E07A5F` & `#3D8387` (Harmoni Akulturasi)

### 3. Tipografi
- **Display / Judul Editorial:** `Fraunces` atau `Playfair Display` (Serif ekspresif, `font-weight: 600–700`, `letter-spacing: -0.02em`) untuk judul utama dan header tiap kawasan.
- **Body & UI Controls:** `Plus Jakarta Sans` (Sans-serif modern, bersih, ramah dibaca pada paragraf sejarah maupun label tombol).
- **Monospace / Metadata:** `JetBrains Mono` untuk indikator koordinat (`06°58'S 110°25'E`), penomoran kawasan (`01`–`04`), dan jam WIB.

### 4. Bentuk, Elevasi & Motion
- **Border Radius:**
  - Window Container: `rounded-2xl` (`16px`) dengan border `1px solid var(--border-subtle)`.
  - Floating Pill Navbar & Tab Bar: `rounded-full` (`9999px`).
  - Kartu Foto Unsplash: `rounded-xl` (`12px`).
- **Shadow (Tumpukan Kartu):**
  - Window tidak aktif: `0 10px 25px -5px rgba(38, 30, 24, 0.08)`
  - Window aktif (paling atas): `0 24px 48px -12px rgba(38, 30, 24, 0.18)`
- **Physics & Animasi:**
  - Menggunakan *spring transition* (`stiffness: 320, damping: 28`) saat jendela dibuka, ditutup, atau naik ke tumpukan teratas.
  - Wajib menghormati preferensi sistem `prefers-reduced-motion`.
