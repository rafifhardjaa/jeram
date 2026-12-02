# Design System & Visual Guidelines (`DESIGN.md`)

### 1. Filosofi Visual: "Happy Earth Layered Heritage"
Menggabungkan kehangatan palet warna bumi Nusantara yang cerah dan bersahabat (*Happy Earth*) dengan metafora tumpukan lapisan sejarah (*Layered OS Windows*). Desain menghindari warna gelap yang suram dan menggantinya dengan permukaan kertas hangat, terakota bata, hijau daun sage, dan kuning kunyit yang hidup.

### 1a. Dial Desain
`Dial: ENERGY 3 / RHYTHM 2 / MOTION 2`
- **ENERGY 3:** antarmuka OS kustom (wallpaper, dock, jendela bertumpuk) menyapa pengunjung dengan tegas sejak layar pertama.
- **RHYTHM 2:** jendela kawasan seragam, sementara jendela utilitas (cerita, galeri, peta, kamus) memberi jeda komposisi yang berbeda.
- **MOTION 2:** pegas jendela, seret, dan angkat dock memberi umpan balik interaktif tanpa animasi dekoratif berlebih, dan tunduk pada `prefers-reduced-motion`.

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
- **Display / Judul Editorial:** `Trebuchet MS` (grotesque humanis tebal, `font-weight: 700`, `letter-spacing: -0.02em`) untuk judul utama dan header tiap kawasan. Rujukannya adalah gaya title bar Windows XP yang ramah tetapi tegas.
- **Body & UI Controls:** `Tahoma` (sans-serif rapat dan mudah dibaca pada ukuran kecil, dipakai untuk paragraf sejarah maupun label tombol).
- **Monospace / Metadata:** `JetBrains Mono` untuk indikator koordinat (`06°58'S 110°25'E`), penomoran kawasan (`01`–`04`), dan jam WIB.

### 4. Bentuk, Elevasi & Motion
- **Border Radius:**
  - Window Container: `rounded-[10px]` dengan border `1px solid var(--border-subtle)` dan title bar setinggi `36px` berisi dua tombol lampu lalu lintas di kiri.
  - Menu Bar: bar tipis `36px` di puncak layar, satu-satunya permukaan gelap di meja kerja.
  - Floating Pill Navbar & Tab Bar: `rounded-full` (`9999px`).
  - Kartu Foto Unsplash: `rounded-xl` (`12px`).
- **Shadow (Tumpukan Kartu):**
  - Window tidak aktif: `0 10px 25px -5px rgba(38, 30, 24, 0.08)`
  - Window aktif (paling atas): `0 24px 48px -12px rgba(38, 30, 24, 0.18)`
- **Physics & Animasi:**
  - Menggunakan *spring transition* (`stiffness: 320, damping: 28`) saat jendela dibuka, ditutup, atau naik ke tumpukan teratas.
  - Wajib menghormati preferensi sistem `prefers-reduced-motion`.

### 5. Design Read & Alasan Teknik
**Design Read:** dibaca sebagai arsip budaya kota untuk pengunjung baru, bersuara editorial museum, memakai metafora meja kerja OS di atas permukaan kertas hangat.

- **Gradien:** hanya muncul di langit dan perbukitan wallpaper SVG, serta lapisan gelap di kaki foto agar caption tetap terbaca. Fungsinya membangun cakrawala Semarang, bukan hiasan default.
- **Wallpaper:** foto Lawang Sewu asli dari arsip Unsplash, bukan ilustrasi. Dipasang lewat CSS dengan media query supaya ponsel tidak mengunduh berkas 1920px.
- **Glassmorphism:** hanya di menu bar dan dock (dua permukaan), keduanya chrome yang harus terbaca di atas foto. Header mobile, tab bar, dan lightbox tetap opak.
- **Elevasi:** `shadow-window` menandai tumpukan jendela, `shadow-float` khusus chrome yang melayang (dock, tab bar, lightbox).
- **Ikon:** dipilih sesuai isi, yaitu Landmark (Kota Lama), Store (Pecinan), MoonStar (Kauman), Egg (Warak Ngendog, "ngendog" berarti bertelur), ScrollText (cerita), Images (galeri), Map (peta), BookOpen (kamus). Tidak ada ikon dekoratif.
- **Huruf mono dan label kapital berjarak lebar:** meniru label arsip dan metadata koordinat, alasan karakternya adalah arsip kota.
- **Jendela kawasan seragam:** empat kawasan adalah dataset paralel yang dibandingkan berdampingan, sedangkan jendela utilitas (cerita, galeri, peta, kamus) memecah irama komposisi.
