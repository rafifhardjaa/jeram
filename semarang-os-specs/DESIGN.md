# Design System & Visual Guidelines (`DESIGN.md`)

### 1. Filosofi Visual: "Happy Earth Layered Heritage"
Menggabungkan kehangatan palet warna bumi Nusantara yang cerah dan bersahabat (*Happy Earth*) dengan metafora tumpukan lapisan sejarah (*Layered OS Windows*). Desain menghindari warna gelap yang suram dan menggantinya dengan permukaan kertas hangat, terakota bata, hijau daun sage, dan kuning kunyit yang hidup.

### 1a. Dial Desain
`Dial: ENERGY 4 / RHYTHM 3 / MOTION 3`
- **ENERGY 4:** meja kerja macOS Sequoia yang utuh: menu bar, dock, ikon desktop, jendela bertumpuk, Spotlight, dan Pusat Kontrol menyapa pengunjung sejak layar pertama.
- **RHYTHM 3:** Finder, TextEdit, Preview, Catatan, Peta, dan Pengaturan punya komposisi masing-masing, tetapi berbagi satu sistem jendela dan satu bahasa warna.
- **MOTION 3:** pegas jendela, pembesaran dock berbasis jarak kursor, seret ikon dan jendela, serta transisi tema yang tunduk pada `prefers-reduced-motion`.

### 2. Palet Warna (Color Tokens)
Dua tema memakai token CSS yang sama, dipetakan ke Tailwind lewat `@theme inline`. Tema ditulis ke `document.documentElement.dataset.theme` dan disimpan di `localStorage` (`semarang-settings`), dengan skrip pra-paint di `layout.tsx` agar tidak ada kedipan tema.

- **Tema Terang, "Happy Earth Daylight":**
  - `--ui-canvas`: `#F4ECE1` (Warm Sand)
  - `--ui-paper`: `#FFFDF9` (Cream Paper)
  - `--ui-ink`: `#1F1915` (Deep Espresso Ink)
  - `--ui-umber`: `#5F5145` (Warm Umber)
  - `--ui-clay`: `#E2D5C3` (Warm Clay Border)
  - `--ui-glass`: `rgb(255 252 247 / 0.62)` dengan `backdrop-filter: blur(24px) saturate(160%)`
- **Tema Gelap, "Semarang Malam":**
  - `--ui-canvas`: `#141210`, `--ui-paper`: `#201C19`, `--ui-ink`: `#F5EFE6`, `--ui-umber`: `#BCAE9F`, `--ui-clay`: `#3B342D`
  - `--ui-glass`: `rgb(28 25 22 / 0.66)`, `--ui-glass-border`: `rgb(255 255 255 / 0.12)`
- **Permukaan kaca hanya untuk chrome:** menu bar, dock, title bar, sidebar Finder, Spotlight, dan Pusat Kontrol. Isi jendela tetap opak agar teks panjang nyaman dibaca.
- **Kaca dapat diatur:** slider "Intensitas kaca" menulis `--ui-blur` dari `0px` sampai `40px`.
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
  - Window Container: `rounded-[10px]` dengan border `1px solid var(--border-subtle)` dan title bar setinggi `36px` berisi tiga tombol lampu lalu lintas di kiri: tutup, minimalkan, dan perbesar.
  - Menu Bar: bar tipis `36px` di puncak layar, satu-satunya permukaan gelap di meja kerja.
  - Floating Pill Navbar & Tab Bar: `rounded-full` (`9999px`).
  - Kartu Foto Unsplash: `rounded-xl` (`12px`).
- **Shadow (Tumpukan Kartu):**
  - Window tidak aktif: `0 10px 25px -5px rgba(38, 30, 24, 0.08)`
  - Window aktif (paling atas): `0 24px 48px -12px rgba(38, 30, 24, 0.18)`
- **Physics & Animasi:**
  - Jendela membuka dengan *spring* `stiffness: 380, damping: 30, mass: 0.8` plus `scale` dan `y`; jendela aktif naik ke tumpukan dengan transisi bayangan.
  - Dock memperbesar ikon berdasarkan jarak kursor dengan mengubah `width`/`height` (`46px` sampai `64px`), sehingga ikon tetangga terdorong tanpa bertumpuk. Tooltip tampil di atas ikon dan titik kecil menandai aplikasi yang terbuka.
  - Ikon desktop dan jendela bisa diseret; `MotionConfig reducedMotion="user"` menghormati preferensi sistem.
  - Tombol hijau atau klik ganda pada title bar memperbesar jendela ke seluruh area kerja (`top` di bawah menu bar, `bottom` di atas dock) dengan sudut `rounded-xl`, lalu mengembalikannya ke ukuran semula.

### 5. Design Read & Alasan Teknik
**Design Read:** dibaca sebagai arsip budaya kota untuk pengunjung baru, bersuara editorial museum, memakai metafora meja kerja OS di atas permukaan kertas hangat.

- **Gradien:** hanya muncul di langit dan perbukitan wallpaper SVG, serta lapisan gelap di kaki foto agar caption tetap terbaca. Fungsinya membangun cakrawala Semarang, bukan hiasan default.
- **Wallpaper:** foto Lawang Sewu asli dari arsip Unsplash, bukan ilustrasi. Dipasang lewat CSS pada semua ukuran layar, termasuk ponsel, dengan scrim gradasi agar ikon dan status bar tetap kontras.
- **Glassmorphism:** dipakai di menu bar, dock, title bar, sidebar Finder, Spotlight, dan Pusat Kontrol. Semuanya chrome yang harus terbaca di atas wallpaper; isi dokumen tetap di permukaan `paper`.
- **Elevasi:** `shadow-window` menandai jendela di bawah tumpukan, `shadow-window-active` jendela teratas, dan `shadow-float` chrome yang melayang.
- **Ikon:** squircle bergradasi dengan kilau dan glyph Lucide untuk Finder, Preview, Catatan, TextEdit, Pengaturan, dan Peta. Folder biru, dokumen kertas, dan thumbnail foto digambar sebagai SVG/`next/image`, bukan ikon garis monokrom.
- **Desktop:** empat folder kawasan, dua dokumen teks, satu berkas foto, dan dua aplikasi tersusun sebagai grid kanan-ke-kiri maksimal lima baris per kolom, sehingga sembilan ikon terbagi menjadi dua kolom lega. Nama file dan folder ditulis organik seperti macOS (`Kota Lama`, `Pecinan & Semawis`, `Cerita Semarang.txt`, `Lawang Sewu.jpg`) tanpa prefiks angka atau akhiran `.app`. Klik dua kali membuka; seret memindahkan tanpa transisi CSS. Mobile memakai home screen OS sendiri: status bar, grid tiga kolom, dock melayang, dan app sheet layar penuh.
- **Satu jendela per aplikasi:** Finder memuat keempat kawasan lewat sidebar dan riwayat, TextEdit memuat dua dokumen lewat tab, sehingga meja kerja tidak penuh jendela bertumpuk.
- **Huruf mono dan label kapital berjarak lebar:** meniru label arsip dan metadata koordinat, alasan karakternya adalah arsip kota.
- **Isi menyesuaikan lebar jendela:** saat diperbesar, Finder memakai dua kolom cerita dan arsip, TextEdit menampilkan daftar isi di samping kolom baca `max-w-2xl`, dan Preview menampilkan filmstrip foto di sisi kanan.
