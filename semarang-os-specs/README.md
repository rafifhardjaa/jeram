# Semarang OS — Kota yang Menumpuk Dirinya

> Eksplorasi interaktif lapisan sejarah dan akulturasi budaya Kota Semarang dalam antarmuka Desktop OS bertema *Happy Earth*.

### Tentang Proyek
Semarang bukan sekadar satu kota tunggal, melainkan ruang hidup tempat berbagai lapisan peradaban bertemu dan menumpuk secara harmonis—mulai dari arsitektur kolonial di **Kota Lama**, denyut perdagangan dan kuliner di **Pecinan**, jejak syiar Islam di **Kauman**, hingga simbol persatuan tiga budaya dalam wujud **Warak Ngendog**.

Proyek ini menerjemahkan filosofi *"kota yang menumpuk dirinya"* menjadi pengalaman web interaktif bergaya **Interactive Desktop OS**, di mana pengunjung dapat membuka, menggeser (*drag*), dan menumpuk (*stack*) jendela-jendela cerita budaya selayaknya menjelajahi meja kerja digital.

### Fitur Utama
- **Interactive Stackable Windows:** Buka, geser, dan tumpuk jendela cerita dari 4 kawasan/ikon budaya Semarang (`01 Kota Lama`, `02 Pecinan`, `03 Kauman`, `04 Warak Ngendog`).
- **Floating Pill Navigation & Live Status Bar:** Navigasi kapsul melayang lengkap dengan indikator koordinat geografis Semarang (`06°58'S 110°25'E`) dan waktu WIB real-time.
- **Warak Ngendog Interactive Explorer:** Klik bagian tubuh Warak Ngendog untuk membedah filosofi akulturasi budaya Tionghoa, Arab, dan Jawa.
- **Galeri Arsip Foto Unsplash:** Kurasi fotografi Kota Semarang beresolusi tinggi dengan tampilan *Photo Lightbox* dan kredit fotografer lengkap.
- **Adaptive Mobile Experience:** Otomatis bertransformasi menjadi antarmuka *Mobile App Stack* dengan *Bottom Tab Bar* saat diakses melalui ponsel.

### Tech Stack
- **Framework:** Next.js (App Router) & TypeScript
- **Styling:** Tailwind CSS v4
- **Animasi & Gestur:** Motion (`motion/react`)
- **Ikon:** Lucide React & Custom Layered SVG
- **Aset Fotografi:** Unsplash

### Cara Menjalankan Secara Lokal
1. Clone repositori ini:
   ```bash
   git clone https://github.com/username/semarang-os.git
   cd semarang-os
   ```
2. Install dependensi:
   ```bash
   pnpm install
   ```
3. Jalankan server development:
   ```bash
   pnpm dev
   ```
4. Buka `http://localhost:3000` di peramban.

### Kredit & Atribusi
Seluruh aset fotografi bersumber dari para fotografer berbakat di [Unsplash](https://unsplash.com) yang mendokumentasikan keindahan sudut-sudut Kota Semarang.
