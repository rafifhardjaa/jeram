"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { GalleryWindow } from "@/components/desktop/GalleryWindow";
import { BottomTabBar } from "@/components/mobile/BottomTabBar";
import { MobileHeader } from "@/components/mobile/MobileHeader";
import { LayerBadge } from "@/components/ui/LayerBadge";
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
  eyebrow: string;
  title: string;
  description?: string;
}

function SectionTitle({ index, eyebrow, title, description }: SectionTitleProps) {
  return (
    <div>
      <p className="font-mono text-[9px] tracking-[0.18em] text-umber uppercase">
        <span className="text-ink">{index}</span> · {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl leading-[1.08] text-ink">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-prose text-sm leading-6 text-umber">
          {description}
        </p>
      ) : null}
    </div>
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
          <p className="font-mono text-[9px] tracking-[0.18em] text-umber uppercase">
            Eksplorasi budaya · Semarang
          </p>
          <h2 className="mt-3 max-w-[12ch] font-display text-[2.65rem] leading-[1.02] tracking-[-0.03em] text-ink">
            Kota yang Menumpuk Dirinya
          </h2>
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

          <div className="mt-5 grid grid-cols-2 gap-2">
            {REGIONS.map((region) => (
              <a
                key={region.id}
                href={`#${region.id}`}
                className="group rounded-xl border border-clay bg-paper p-3 transition active:scale-[0.99]"
              >
                <span
                  className="mb-2 block h-1 w-8 rounded-full"
                  style={{ backgroundColor: region.accentColor }}
                  aria-hidden="true"
                />
                <span
                  className="font-mono text-[9px] tracking-[0.12em]"
                  style={{ color: region.accentInk }}
                >
                  {region.number}
                </span>
                <span className="mt-0.5 block font-display text-base leading-tight font-semibold text-ink">
                  {region.title}
                </span>
                <span className="mt-0.5 block text-[10px] leading-4 text-umber">
                  {region.subtitle}
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="kawasan" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="01"
            eyebrow="Empat lapisan"
            title="Pilih lapisan ceritanya"
            description="Setiap kawasan punya cerita, foto, dan jejak yang bisa kamu telusuri satu per satu."
          />

          <div className="mt-5 space-y-4">
            {REGIONS.map((region) => (
              <article
                key={region.id}
                id={region.id}
                className="scroll-mt-20 overflow-hidden rounded-2xl border border-clay bg-paper shadow-window"
              >
                <div
                  className="h-1.5 w-full"
                  style={{ backgroundColor: region.accentColor }}
                  aria-hidden="true"
                />
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <LayerBadge
                      number={region.number}
                      softColor={region.accentSoft}
                      inkColor={region.accentInk}
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] tracking-[0.06em] text-umber">
                        {region.era}
                      </p>
                      <h3 className="mt-0.5 font-display text-2xl leading-tight text-ink">
                        {region.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-4 text-umber">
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
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="cerita" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="02"
            eyebrow="Garis waktu"
            title="Enam titik yang membentuk kota"
            description="Dari kanal VOC sampai kirab Warak Ngendog, setiap peristiwa menambah lapisan baru pada wajah Semarang."
          />
          <div className="mt-5 rounded-2xl border border-clay bg-paper p-4 shadow-window">
            <StoryTimeline onSelectRegion={goToRegion} />
          </div>
        </section>

        <section id="galeri" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="03"
            eyebrow="Arsip visual"
            title="Foto dari empat lapisan"
            description="Kumpulan foto Kota Semarang dari Unsplash, lengkap dengan cerita dan nama fotografernya."
          />
          <div className="mt-5 overflow-hidden rounded-2xl border border-clay bg-paper shadow-window">
            <GalleryWindow onlyOn="mobile" />
          </div>
        </section>

        <section id="peta" className="scroll-mt-20 px-4 py-8">
          <SectionTitle
            index="04"
            eyebrow="Peta asli"
            title="Temukan tiap lapisan di peta"
            description="Peta Google asli Kota Semarang. Pilih kawasan untuk memindahkan titik, dan peta baru dimuat saat kamu memintanya agar halaman tetap ringan."
          />
          <div className="mt-5 rounded-2xl border border-clay bg-paper p-4 shadow-window">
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
            eyebrow="Kosakata lokal"
            title="Kamus Semarangan"
            description="Dari dugderan sampai wingko, kenali kata-kata yang tumbuh bersama kota ini."
          />
          <div className="mt-5 rounded-2xl border border-clay bg-paper p-4 shadow-window">
            <KamusSemarang />
          </div>
        </section>

        <footer className="px-4 pt-6 pb-4">
          <div className="rounded-2xl border border-clay bg-paper p-5">
            <p className="font-display text-2xl text-ink">Semarang OS</p>
            <p className="mt-2 text-xs leading-5 text-umber">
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
