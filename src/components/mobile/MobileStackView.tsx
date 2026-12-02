"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { GalleryWindow } from "@/components/desktop/GalleryWindow";
import { BottomTabBar } from "@/components/mobile/BottomTabBar";
import { MobileHeader } from "@/components/mobile/MobileHeader";
import { GoogleMapEmbed } from "@/components/widgets/GoogleMapEmbed";
import { KamusSemarang } from "@/components/widgets/KamusSemarang";
import { RegionStory } from "@/components/widgets/RegionStory";
import { StoryTimeline } from "@/components/widgets/StoryTimeline";
import { WarakExplorer } from "@/components/widgets/WarakExplorer";
import { PHOTOS } from "@/data/credits";
import { REGION_MAP, REGIONS } from "@/data/regions";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";
import type { RegionId } from "@/types/culture";

interface SectionTitleProps {
  index: string;
  title: string;
  description?: string;
}

function SectionTitle({ index, title, description }: SectionTitleProps) {
  return (
    <header className="border-t border-clay pt-3">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] tracking-[0.06em] text-umber">
          {index}
        </span>
        <span className="h-px flex-1 bg-clay" aria-hidden="true" />
      </div>
      <h2 className="mt-3 max-w-[18ch] font-display text-[2rem] leading-[1.05] tracking-[-0.02em] text-ink">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-[36ch] text-[13px] leading-6 text-umber">
          {description}
        </p>
      ) : null}
    </header>
  );
}

function HeroPhoto({
  photoId,
  label,
  className,
  sizes,
  priority = false,
}: {
  photoId: string;
  label: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  const openPhoto = useWindowStore((state) => state.openPhoto);
  const photo =
    photoId === PHOTOS.marba.id
      ? PHOTOS.marba
      : photoId === PHOTOS.blenduk.id
        ? PHOTOS.blenduk
        : PHOTOS.semawis;

  return (
    <button
      type="button"
      onClick={() => openPhoto(photo.id)}
      className={`group relative isolate overflow-hidden rounded-2xl border border-clay bg-paper text-left shadow-window ${className ?? ""}`}
      aria-label={`${label}. Perbesar foto ${photo.title}`}
    >
      <Image
        src={photo.url}
        alt={photo.alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <span className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent p-2.5 font-mono text-[9px] tracking-[0.1em] text-paper">
        {label}
      </span>
    </button>
  );
}

export function MobileStackView() {
  const [selectedZone, setSelectedZone] = useState<RegionId>("kota-lama");
  const selectedRegion = REGION_MAP[selectedZone];

  function goToRegion(id: RegionId) {
    const element = document.getElementById(id);

    if (!element) {
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    element.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <div className="min-h-dvh bg-canvas">
      <MobileHeader />

      <div className="mx-auto w-full max-w-2xl pb-28">
        <section id="beranda" className="scroll-mt-20 px-4 pt-7 pb-8">
          <h2 className="max-w-[12ch] font-display text-[2.65rem] leading-[1.02] tracking-[-0.03em] text-ink">
            Kota yang Menumpuk Dirinya
          </h2>
          <p className="mt-3 font-mono text-[10px] tracking-[0.06em] text-umber">
            06&deg;58&apos;S 110&deg;25&apos;E · Semarang
          </p>
          <p className="mt-4 text-sm leading-7 text-umber">
            Semarang tumbuh dari lapisan-lapisan yang saling menempel: kanal
            kolonial, gang pecinan, serambi masjid, dan pasar tempat Warak
            Ngendog dijual setiap Ramadan. Geser, buka, dan tumpuk ceritanya.
          </p>

          <div className="mt-6 grid grid-cols-[1.35fr_1fr] gap-2">
            <HeroPhoto
              photoId={PHOTOS.marba.id}
              label="01 · Kota Lama"
              sizes="(max-width: 768px) 53vw, 360px"
              className="aspect-[4/5]"
              priority
            />
            <div className="grid grid-rows-2 gap-2">
              <HeroPhoto
                photoId={PHOTOS.blenduk.id}
                label="Kubah Blenduk"
                sizes="(max-width: 768px) 40vw, 220px"
                className="min-h-0"
              />
              <HeroPhoto
                photoId={PHOTOS.semawis.id}
                label="Malam Semawis"
                sizes="(max-width: 768px) 40vw, 220px"
                className="min-h-0"
              />
            </div>
          </div>

          <p className="mt-2 font-mono text-[9px] tracking-[0.04em] text-umber">
            Ketuk foto untuk membaca cerita dan melihat kredit fotografer.
          </p>

          <div className="mt-8 border-t border-clay">
            {REGIONS.map((region) => (
              <a
                key={region.id}
                href={`#${region.id}`}
                className="flex items-baseline gap-3 border-b border-clay py-2.5 transition hover:text-ink"
              >
                <span
                  className="font-mono text-[10px]"
                  style={{ color: region.accentInk }}
                >
                  {region.number}
                </span>
                <span className="flex-1 font-display text-[15px] leading-tight font-semibold text-ink">
                  {region.title}
                </span>
                <span className="font-mono text-[9px] text-umber">
                  {region.era}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="kawasan" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="01"
            title="Pilih lapisan ceritanya"
            description="Setiap kawasan punya cerita, foto, dan jejak yang bisa kamu telusuri satu per satu."
          />

          <div className="mt-6 space-y-7">
            {REGIONS.map((region) => (
              <article
                key={region.id}
                id={region.id}
                className="scroll-mt-20 border-t border-clay pt-5 first:border-t-0 first:pt-0"
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-display text-[3.2rem] leading-[0.85] tracking-[-0.05em]"
                    style={{ color: region.accentInk }}
                    aria-hidden="true"
                  >
                    {region.number}
                  </span>
                  <div className="min-w-0 pb-1">
                    <p className="font-mono text-[10px] tracking-[0.04em] text-umber">
                      {region.era}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl leading-tight text-ink">
                      {region.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-4 text-umber">
                      {region.subtitle}
                    </p>
                  </div>
                </div>

                {region.id === "warak" ? (
                  <WarakExplorer className="mt-4" />
                ) : null}

                <RegionStory
                  region={region}
                  showPhotos={region.id !== "warak"}
                  photoViewport="mobile"
                  className="mt-4"
                />
              </article>
            ))}
          </div>
        </section>

        <section id="cerita" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="02"
            title="Enam titik yang membentuk kota"
            description="Dari kanal VOC sampai kirab Warak Ngendog, setiap peristiwa menambah lapisan baru pada wajah Semarang."
          />
          <div className="mt-6">
            <StoryTimeline onSelectRegion={goToRegion} />
          </div>
        </section>

        <section id="galeri" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="03"
            title="Foto dari empat lapisan"
            description="Kumpulan foto Kota Semarang dari Unsplash, lengkap dengan cerita dan nama fotografernya."
          />
          <div className="mt-6">
            <GalleryWindow onlyOn="mobile" />
          </div>
        </section>

        <section id="peta" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="04"
            title="Temukan tiap lapisan di peta"
            description="Peta Google asli Kota Semarang. Pilih kawasan untuk memindahkan titik, dan peta baru dimuat saat kamu memintanya agar halaman tetap ringan."
          />
          <div className="mt-6">
            <div className="flex flex-wrap gap-1.5">
              {REGIONS.map((region) => {
                const active = region.id === selectedZone;

                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => setSelectedZone(region.id)}
                    aria-pressed={active}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] transition",
                      active
                        ? "border-transparent text-paper"
                        : "border-clay text-umber hover:text-ink",
                    )}
                    style={
                      active ? { backgroundColor: region.accentInk } : undefined
                    }
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: region.accentColor }}
                    />
                    {region.number} {region.shortTitle}
                  </button>
                );
              })}
            </div>

            <GoogleMapEmbed
              query={selectedRegion.mapQuery}
              label={selectedRegion.shortTitle}
              className="mt-3"
            />
            <p className="mt-2 font-mono text-[9px] tracking-[0.04em] text-umber">
              Pilih salah satu lapisan untuk membaca ringkasannya.
            </p>

            <div className="mt-3 rounded-xl border border-clay bg-canvas/60 p-3.5">
              <p className="font-mono text-[9px] tracking-[0.12em] text-umber uppercase">
                Lapisan {selectedRegion.number} · {selectedRegion.era}
              </p>
              <h3 className="mt-1 font-display text-xl leading-tight font-bold text-ink">
                {selectedRegion.title}
              </h3>
              <p className="mt-1.5 text-xs leading-5 text-umber">
                {selectedRegion.summary}
              </p>
              <button
                type="button"
                onClick={() => goToRegion(selectedRegion.id)}
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] text-paper transition hover:bg-umber"
              >
                Lihat cerita {selectedRegion.shortTitle}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section id="kamus" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="05"
            title="Kamus Semarangan"
            description="Dari dugderan sampai wingko, kenali kata-kata yang tumbuh bersama kota ini."
          />
          <div className="mt-6">
            <KamusSemarang />
          </div>
        </section>

        <footer className="px-4 pt-8 pb-4">
          <div className="border-t border-clay pt-5">
            <p className="font-display text-2xl text-ink">Semarang OS</p>
            <p className="mt-2 max-w-[42ch] text-xs leading-5 text-umber">
              Proyek eksplorasi budaya Kota Semarang. Seluruh foto berasal dari
              Unsplash dan digunakan dengan kredit lengkap. Tidak ada akun atau
              pelacak iklan. Peta Google hanya dimuat saat kamu menekannya.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-[0.04em]">
              <Link
                href="/privacy-policy"
                className="inline-flex min-h-11 items-center gap-1 text-ink underline decoration-clay underline-offset-4"
              >
                Kebijakan privasi & kredit
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </Link>
              <a
                href="#beranda"
                className="inline-flex min-h-11 items-center text-umber underline decoration-clay underline-offset-4"
              >
                Kembali ke atas
              </a>
            </div>
          </div>
        </footer>
      </div>

      <BottomTabBar />
    </div>
  );
}
