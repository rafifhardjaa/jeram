"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroArt, KaumanArt, KotaLamaArt, PecinanArt } from "./art";
import { Warak } from "./warak";

const chapters = [
  {
    id: "kota-lama",
    no: "01",
    title: "Kota Lama",
    accent: "var(--ochre)",
    Art: KotaLamaArt,
    blocks: [
      {
        head: "Kota di dalam kota",
        body: [
          "Sebelum Semarang jadi kota pelabuhan yang riuh, ada satu kawasan yang dibangun seperti Eropa dipindahkan ke pesisir Jawa: kanal, jembatan, gereja berkubah, dan gedung-gedung yang jendelanya tinggi supaya panas tidak masuk.",
          "Gedung Blenduk berdiri di tengahnya sejak abad ke-18. Kubahnya masih jadi patokan orang kalau tersesat di gang-gang sempit.",
        ],
        fact: "Kawasan ini dulu dijuluki Little Netherlands.",
      },
      {
        head: "Yang tersisa dari air",
        body: [
          "Kota Lama dibangun di atas jaringan kanal. Air yang dulu jadi jalan sekarang jadi batas: di satu sisi gedung yang dirawat, di sisi lain dinding yang mengelupas dan besi yang berkarat.",
          "Justru di situ lapisannya kelihatan. Kota ini tidak pernah selesai dibangun ulang — ia cuma menumpuk.",
        ],
        fact: "Turun naik muka air tanah masih menentukan hidup kawasan ini.",
      },
      {
        head: "Cara melihatnya",
        body: [
          "Datang pagi, sebelum kafe buka. Warna dinding masih dingin, dan suara sepatu di batu jalan terdengar seperti suara kota lama yang sedang bangun.",
        ],
      },
    ],
  },
  {
    id: "pecinan",
    no: "02",
    title: "Pecinan",
    accent: "var(--vermilion)",
    Art: PecinanArt,
    blocks: [
      {
        head: "Gang Lombok",
        body: [
          "Di seberang kanal, baunya berubah: hio, kopi, dan minyak goreng. Klenteng Tay Kak Sie sudah berdiri di sini sejak abad ke-18, dan gang di depannya masih jadi urat nadi perdagangan yang sama.",
          "Lampion digantung bukan untuk turis. Ia digantung karena memang begitu caranya menandai malam.",
        ],
        fact: "Tay Kak Sie berdiri sekitar 1746.",
      },
      {
        head: "Bahasa yang bercampur",
        body: [
          "Di warung-warung sini, kalimat bisa dimulai dalam bahasa Jawa dan selesai dalam bahasa Tionghoa — atau sebaliknya. Tidak ada yang merasa aneh.",
          "Itu bukan campuran yang dipaksakan. Itu bahasa yang tumbuh karena orang-orangnya memang tinggal bersama sejak lama.",
        ],
        fact: "Pasar Semawis menghidupkan lagi kawasan ini tiap akhir pekan.",
      },
      {
        head: "Malam di Semawis",
        body: [
          "Setelah gelap, gang-gang sempit berubah jadi lorong cahaya. Bangku plastik, wajan besar, dan asap yang naik ke kabel-kabel.",
          "Di sini budaya tidak dipamerkan di museum. Ia dimakan, sambil berdiri.",
        ],
      },
    ],
  },
  {
    id: "kauman",
    no: "03",
    title: "Kauman",
    accent: "var(--teal)",
    Art: KaumanArt,
    blocks: [
      {
        head: "Kampung di balik pasar",
        body: [
          "Kauman adalah kampung yang tumbuh di belakang pasar dan masjid. Rumah-rumahnya rapat, gang-nya sempit, dan hampir semua pintu menghadap ke dalam — ke tetangga, bukan ke jalan.",
          "Pasar Johar jadi pusatnya sejak lama: kain, rempah, dan suara tawar-menawar yang tidak pernah benar-benar berhenti.",
        ],
        fact: "Nama Kauman merujuk pada kampung para santri dan pengurus masjid.",
      },
      {
        head: "Menara dan payung",
        body: [
          "Masjid Agung Jawa Tengah berdiri megah di sisi barat, dengan payung hidrolik raksasa yang membuka seperti kelopak. Bentuknya meminjam bahasa bangunan yang jauh lebih tua: kubah, menara, dan lengkung.",
          "Dari kejauhan, ia terlihat seperti lapisan baru yang sengaja ditaruh di atas lapisan lama — dan memang begitu.",
        ],
      },
      {
        head: "Kota yang padat",
        body: [
          "Semua lapisan tadi akhirnya bertemu di sini: di gang yang sempit, di warung yang buka subuh, di jemuran yang melintang di atas kepala.",
          "Semarang tidak butuh dibayangkan sebagai kota yang damai. Ia cukup dilihat sebagai kota yang sudah lama belajar hidup berdempetan.",
        ],
      },
    ],
  },
];

export function Journey() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const revealEls = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );
    revealEls.forEach((node) => io.observe(node));

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return () => io.disconnect();

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(".progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: "top top", end: "max", scrub: 0.4 },
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((section) => {
        gsap.utils.toArray<HTMLElement>("[data-speed]", section).forEach((layer) => {
          const speed = parseFloat(layer.dataset.speed ?? "0.3");
          gsap.fromTo(
            layer,
            { yPercent: speed * 6 },
            {
              yPercent: -speed * 30,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.5,
              },
            }
          );
        });
      });

      gsap.to(".hero__copy", {
        opacity: 0,
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "55% top",
          scrub: true,
        },
      });
    }, el);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={root}>
      <div className="progress" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      {/* ---------------- hero ---------------- */}
      <section className="hero" data-parallax>
        <div className="hero__pin">
          <div className="hero__art">
            <HeroArt />
          </div>

          <div className="hero__copy">
            <p className="kicker">Jelajah Nusantara Digital · Semarang</p>
            <h1 className="display hero__title">
              <span>Semarang</span>
              <span style={{ fontSize: "0.34em", lineHeight: 1.05, marginTop: "0.35em" }}>
                kota yang <em>menumpuk</em> dirinya
              </span>
            </h1>
            <p className="hero__lede">
              Tiga kota berdiri di tempat yang sama. Kau hanya perlu tahu ke mana harus
              melihat.
            </p>
          </div>

          <div className="hero__meta kicker">
            06°58′ S<br />
            110°25′ E
          </div>

          <div className="hero__hint">Gulir</div>
        </div>
      </section>

      {/* ---------------- chapters ---------------- */}
      {chapters.map((chapter) => {
        const Art = chapter.Art;
        return (
          <section
            key={chapter.id}
            id={chapter.id}
            className="chapter"
            data-parallax
            style={{ "--accent": chapter.accent } as React.CSSProperties}
          >
            <div className="chapter__art" data-ghost={chapter.no}>
              <Art />
            </div>

            <div className="chapter__body">
              <header className="chapter__head" data-reveal>
                <span className="chapter__no display">{chapter.no}</span>
                <h2 className="display chapter__title">{chapter.title}</h2>
              </header>

              {chapter.blocks.map((block) => (
                <article className="block" key={block.head} data-reveal>
                  <h3>{block.head}</h3>
                  {block.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                  {block.fact ? <p className="block__fact">{block.fact}</p> : null}
                </article>
              ))}
            </div>
          </section>
        );
      })}

      {/* ---------------- warak ---------------- */}
      <section className="warak" id="warak" data-reveal>
        <div className="wrap">
          <Warak />
        </div>
      </section>

      {/* ---------------- closing ---------------- */}
      <footer className="closing">
        <div className="wrap">
          <p className="kicker" data-reveal>
            Penutup
          </p>
          <h2 className="display closing__title" data-reveal>
            Kau baru saja berjalan di tiga kota yang berdiri di tempat yang sama.
          </h2>
          <p className="closing__body" data-reveal>
            Kota Lama, Pecinan, Kauman — tidak ada yang lebih dulu, tidak ada yang menang.
            Semarang tumbuh dengan cara menumpuk lapisan, dan Warak Ngendog adalah caranya
            mengakui bahwa ketiganya memang satu badan.
          </p>

          <div className="credits">
            <span>Jelajah Nusantara Digital · Lomba Web Interaktif 2026</span>
            <span>Semarang, Jawa Tengah</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
