# Jeram — Jelajah Nusantara Digital: Semarang

> **Tiga lapis kota, satu makhluk.** Semarang bukan satu kota, tapi tiga kota yang tumbuh saling menimpa — dan Warak Ngendog adalah bukti bahwa ketiganya bisa jadi satu.

Website interaktif untuk lomba **Jelajah Nusantara Digital: Wisata dan Budaya Daerahku** (Himatif UMPKU).

---

## Deskripsi Karya

Semarang punya tiga lapisan budaya yang hidup berdampingan: **Kota Lama** (lapisan Eropa kolonial), **Pecinan/Semawis** (lapisan Tionghoa), dan **Kauman** (lapisan Jawa-Islam). Alih-alih menyajikannya sebagai katalog wisata, karya ini menyusun ketiganya sebagai *perjalanan menembus lapisan kota*.

Penutupnya adalah **Warak Ngendog** — makhluk khas Semarang berwujud kepala naga, badan kambing, dan sayap burung yang muncul setiap festival **Dugderan**. Dalam satu tubuh, tiga budaya itu menyatu. Itulah tesis karyanya.

Pengalaman utamanya berbasis scroll: hero tetap di tempat (sticky) sementara konten dan lapisan kota bergerak di atasnya dengan efek parallax berlapis, sehingga pengunjung merasa *masuk* ke dalam kota, bukan sekadar berpindah slide.

### Destinasi / unsur budaya

1. **Kota Lama** — Gedung Blenduk, kawasan kolonial, kanal dan gedung tua.
2. **Pecinan / Semawis** — Klenteng, pasar malam Semawis, akulturasi Tionghoa-Jawa.
3. **Kauman / Masjid Agung Jawa Tengah** — lapisan Jawa-Islam dan kehidupan kampung kota.
4. **Warak Ngendog & Dugderan** — simbol penyatu ketiga lapisan, sekaligus penutup narasi.

### Fitur interaktif

- **Rakit Warak Ngendog** — pengunjung menyusun kepala naga, badan kambing, dan sayap burung; setiap bagian yang terpasang membuka penjelasan satu lapisan budaya.
- **Scroll storytelling dengan parallax** — hero sticky, lapisan latar bergerak dengan kecepatan berbeda.

---

## Teknologi

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS**
- **GSAP + ScrollTrigger** untuk animasi berbasis scroll dan parallax
- **Vercel** untuk deploy

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Build produksi:

```bash
npm run build
npm start
```

---

## Sumber & Aset

> Bagian ini diperbarui setiap kali aset baru masuk.

| Aset | Sumber | Lisensi/Keterangan |
|------|--------|--------------------|
| Foto & dokumentasi Semarang | Dokumentasi pribadi | Hak milik penulis |
| Siluet/ilustrasi layer parallax | Dibuat sendiri (SVG) | Hak milik penulis |
| Referensi sejarah & budaya | _TBD_ | Akan dicantumkan lengkap |

Aset pihak ketiga wajib mencantumkan sumber dan lisensi di tabel ini sebelum submission final.

## Penggunaan AI

- AI digunakan sebagai alat bantu penulisan kode, penyusunan struktur narasi, dan pembuatan ilustrasi siluet layer.
- Seluruh keputusan desain, pemilihan materi budaya, dan verifikasi fakta sejarah dilakukan oleh penulis.
- Daftar lengkap penggunaan AI akan dilengkapi pada submission final.

---

## Status

🚧 Dalam pengembangan — commit awal untuk keperluan pendaftaran.
