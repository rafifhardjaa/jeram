# Engineering & Coding Rules (`RULES.md`)

### 1. Aturan Kode & TypeScript
- Wajib menggunakan TypeScript `strict: true`. Dilarang menggunakan tipe `any`; seluruh objek data kawasan dan foto Unsplash harus memiliki `interface` eksplisit di `src/types/`.
- Gunakan komponen fungsional dengan named exports untuk komponen UI (`export function CultureWindow()`) dan default export hanya untuk file routing Next.js (`page.tsx`, `layout.tsx`).

### 2. Aturan Styling & Responsivitas
- Gunakan Tailwind CSS utility classes dan CSS variables dari `DESIGN.md`. Hindari inline `style={{}}` kecuali untuk nilai koordinat drag dinamis atau `z-index` yang dihitung saat runtime.
- Setiap fitur interaktif yang dibuat di desktop (`>= 768px`) wajib memiliki padanan fungsional yang rapi di mobile (`< 768px`) tanpa horizontal overflow.

### 3. Aturan Aset & Gambar (Unsplash)
- Dilarang menaruh file gambar mentah berukuran besar (> 500KB) di dalam folder `public/`.
- Seluruh foto dokumentasi budaya dari Unsplash wajib dimuat melalui komponen `next/image` dengan atribut `alt` deskriptif dalam Bahasa Indonesia yang baik dan benar.
- Setiap foto Unsplash yang ditampilkan di UI wajib terdaftar di `src/data/credits.ts` beserta nama fotografer dan tautan profil Unsplash aslinya.

### 4. Aturan Performa & Aksesibilitas
- Target skor Lighthouse minimal 95 di semua kategori.
- Seluruh elemen interaktif (tombol close window, tab pill, kartu foto) harus dapat diakses menggunakan keyboard (`Tab`, `Enter`, `Space`, `Esc`) dan memiliki indikator `:focus-visible` yang kontras.
- Batasi area drag jendela (`dragConstraints`) agar jendela tidak pernah terseret keluar layar hingga hilang dan tidak bisa diklik kembali.
