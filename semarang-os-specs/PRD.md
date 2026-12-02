# Product Requirements Document (PRD)
## Project: Semarang OS — Kota yang Menumpuk Dirinya

### 1. Ringkasan Produk
**Semarang OS** adalah aplikasi web interaktif bertema budaya daerah (Kota Semarang) yang dirancang untuk kompetisi desain dan pengembangan web. Mengadopsi paradigma *Interactive Desktop OS UI* yang dipadukan dengan narasi sejarah berlapis (*layered storytelling*), website ini memvisualisasikan pertemuan empat lapisan budaya utama Semarang—Kolonial (Kota Lama), Tionghoa (Pecinan), Melayu-Arab (Kauman), dan Akulturasi Jawa (Warak Ngendog)—sebagai jendela-jendela interaktif yang dapat digeser, ditumpuk, dan dieksplorasi secara langsung oleh pengguna.

### 2. Tujuan & Target Audiens
- **Tujuan Utama:** Memenangkan kompetisi web budaya daerah melalui pendekatan pengalaman pengguna (UX) yang orisinal, interaktif, edukatif, dan ringan.
- **Target Audiens:** Dewan juri lomba web, pelajar/mahasiswa, serta masyarakat umum yang tertarik dengan sejarah dan budaya Kota Semarang.

### 3. Fitur Utama (Core Features)
1. **Interactive Desktop Workspace (Desktop View `>= 768px`)**
   - Canvas latar belakang bertema *Happy Earth* dengan siluet arsitektur Semarang berlapis dan indikator koordinat geografis (`06°58'S 110°25'E`) serta jam WIB real-time.
   - **Floating Pill Navbar / Dock:** Navigasi kapsul melayang untuk membuka atau memanggil kembali jendela kawasan (`01 Kota Lama`, `02 Pecinan`, `03 Kauman`, `04 Warak Ngendog`).
   - **Draggable & Stackable Windows:** Setiap jendela dapat di-drag bebas di dalam area kerja, ditutup, di-minimize, dan otomatis naik ke lapisan paling atas (`z-index` tertinggi) saat diklik.
   - **Desktop Shortcut Icons:** Ikon folder dan file lokal di atas canvas untuk akses cepat ke galeri foto, peta rute, dan mini-app budaya.
2. **4 Jendela Eksplorasi Budaya (Culture Windows)**
   - **01 Kota Lama:** Narasi arsitektur indisch, Gereja Blenduk, dan Lawang Sewu dilengkapi galeri foto Unsplash beresolusi tinggi.
   - **02 Pecinan & Semawis:** Sejarah kawasan Pecinan, Klenteng Tay Kak Sie / Sam Poo Kong, serta kuliner akulturasi (Lumpia & Wingko).
   - **03 Kauman & Religi:** Sejarah Kampung Kauman, Masjid Agung Semarang, dan tradisi Dugderan.
   - **04 Warak Ngendog (Interactive Mini-App):** Widget interaktif tempat pengguna dapat mengklik bagian kepala (Naga/Tionghoa), badan (Buraq/Arab), dan kaki (Kambing/Jawa) untuk membaca filosofi akulturasi warga Semarang.
3. **Photo Loupe / Lightbox Viewer**
   - Tampilan galeri foto bergaya kartu pos / arsip yang bisa diklik untuk memperbesar gambar, membaca cerita di balik foto, dan melihat kredit fotografer Unsplash.
4. **Adaptive Mobile App View (`< 768px`)**
   - Transformasi otomatis menjadi tata letak vertikal bergaya aplikasi mobile native dengan *Compact Top Header*, *Stackable Cards*, dan *Floating Bottom Tab Bar* agar tetap nyaman dioperasikan dengan satu tangan di ponsel.
5. **Keyboard Navigation & Accessibility**
   - Pintasan keyboard angka `1–4` untuk membuka/menumpuk masing-masing jendela budaya, `Esc` untuk menutup jendela aktif atau lightbox, serta dukungan pembaca layar (`aria-label`).

### 4. Non-Functional Requirements
- **Performa:** Skor Google Lighthouse minimal `95` untuk Performance, Accessibility, Best Practices, dan SEO.
- **Tanpa Login / Zero Friction:** Seluruh konten dan interaksi langsung terbuka tanpa autentikasi atau database eksternal.
