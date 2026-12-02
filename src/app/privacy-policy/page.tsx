import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { PHOTO_LIST, PHOTOGRAPHER_CREDITS } from "@/data/credits";

export const metadata: Metadata = {
  title: "Kebijakan Privasi & Kredit",
  description:
    "Kebijakan privasi Semarang OS serta kredit lengkap fotografer Unsplash yang karyanya ditampilkan di situs ini.",
};

const CREDIT_GROUPS = PHOTOGRAPHER_CREDITS.map((credit) => ({
  ...credit,
  photos: PHOTO_LIST.filter(
    (photo) => photo.photographerUrl === credit.profileUrl,
  ),
}));

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-dvh bg-canvas">
      <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-umber transition hover:text-ink"
        >
          <span aria-hidden="true">←</span> Kembali ke meja kerja
        </Link>

        <header className="mt-6 flex items-center gap-3">
          <BrandMark />
          <div>
            <p className="font-display text-lg leading-none font-semibold text-ink">
              Semarang OS
            </p>
            <p className="mt-1 font-mono text-[8px] tracking-[0.16em] text-umber uppercase">
              Kota yang Menumpuk Dirinya
            </p>
          </div>
        </header>

        <h1 className="mt-8 font-display text-4xl leading-tight text-ink sm:text-5xl">
          Kebijakan Privasi & Kredit
        </h1>
        <p className="mt-2 font-mono text-[10px] tracking-[0.08em] text-umber">
          Terakhir diperbarui: 2 Desember 2026
        </p>

        <div className="mt-8 space-y-8">
          <section>
            <h2 className="font-display text-2xl text-ink">
              1. Komitmen privasi
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-umber">
              <p>
                Semarang OS adalah situs eksplorasi budaya yang berjalan
                sepenuhnya di sisi klien. Kami tidak meminta pendaftaran akun,
                nama, alamat email, atau informasi identitas pribadi lainnya.
              </p>
              <p>
                Kami tidak menggunakan pelacak iklan pihak ketiga, tidak
                menjual data interaksi, dan tidak mengirim data kunjungan ke
                server mana pun di luar permintaan peta yang kamu picu sendiri
                (lihat bagian 3).
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">
              2. Penyimpanan lokal
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-umber">
              <p>
                Aplikasi ini hanya menyimpan tata letak jendela di memori
                peramban selama sesi kunjungan berlangsung. Data tersebut
                tidak pernah dikirim ke server eksternal dan akan hilang saat
                halaman ditutup atau dimuat ulang.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">
              3. Peta Google
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-umber">
              <p>
                Jendela peta memakai layanan Google Maps. Peta tidak dimuat saat
                halaman dibuka. Ia baru dimuat setelah kamu menekan tombol
                tampilkan peta, sehingga tidak ada permintaan ke Google sebelum
                kamu memintanya.
              </p>
              <p>
                Setelah dimuat, Google dapat menempatkan cookie atau
                mengumpulkan data teknis sesuai kebijakan privasi Google. Kami
                tidak mengirim data tambahan apa pun ke Google selain kata
                pencarian lokasi yang kamu pilih sendiri.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">
              4. Lisensi dan atribusi gambar
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-umber">
              <p>
                Seluruh aset fotografi Kota Semarang yang ditampilkan dalam
                aplikasi ini bersumber dari Unsplash dan digunakan sesuai
                ketentuan Lisensi Unsplash. Foto digunakan untuk keperluan
                edukatif dan promosi budaya Kota Semarang.
              </p>
              <p>
                Nama fotografer dan tautan menuju halaman karya asli dicantumkan
                pada setiap tampilan detail foto serta pada daftar kredit di
                bawah ini.
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">
              5. Kredit fotografer
            </h2>
            <p className="mt-2 text-sm leading-7 text-umber">
              Terima kasih kepada para fotografer yang mendokumentasikan sudut
              Kota Semarang dan membagikan karyanya melalui Unsplash.
            </p>
            <ul className="mt-4 space-y-3">
              {CREDIT_GROUPS.map((credit) => (
                <li
                  key={credit.profileUrl}
                  className="rounded-xl border border-clay bg-paper p-4"
                >
                  <a
                    href={credit.profileUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-9 items-center gap-1.5 font-display text-lg font-semibold text-ink underline decoration-clay underline-offset-4 transition hover:decoration-ink"
                  >
                    {credit.name}
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                  <ul className="mt-2 space-y-1.5">
                    {credit.photos.map((photo) => (
                      <li key={photo.id} className="text-xs leading-5 text-umber">
                        <a
                          href={photo.photoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="underline decoration-clay underline-offset-2 transition hover:text-ink hover:decoration-ink"
                        >
                          {photo.title}
                        </a>
                        <span className="text-umber"> · {photo.location}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl text-ink">
              6. Kontak pengembang
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-7 text-umber">
              <p>
                Untuk pertanyaan tentang proyek ini atau permintaan koreksi
                informasi sejarah dan kredit foto, silakan hubungi pengembang
                melalui repositori proyek.
              </p>
              <a
                href="https://github.com/rafifhardjaa/jeram"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-clay bg-paper px-4 py-2 font-mono text-[10px] tracking-[0.04em] text-ink transition hover:bg-canvas"
              >
                Buka repositori proyek
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>

        <footer className="mt-10 border-t border-clay pt-5">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-umber transition hover:text-ink"
          >
            <span aria-hidden="true">←</span> Kembali ke Semarang OS
          </Link>
        </footer>
      </div>
    </main>
  );
}
