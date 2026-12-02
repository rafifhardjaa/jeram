"use client";

import { useState } from "react";
import { PhotoGallery } from "@/components/widgets/PhotoGallery";
import { PHOTO_LIST } from "@/data/credits";
import { REGIONS } from "@/data/regions";
import { cn } from "@/lib/utils";
import type { RegionId } from "@/types/culture";

type GalleryFilter = "semua" | RegionId;

interface GalleryWindowProps {
  onlyOn?: "desktop" | "mobile";
}

export function GalleryWindow({ onlyOn }: GalleryWindowProps) {
  const [filter, setFilter] = useState<GalleryFilter>("semua");

  const filters: Array<{ id: GalleryFilter; label: string; count: number }> = [
    { id: "semua", label: "Semua", count: PHOTO_LIST.length },
    ...REGIONS.filter((region) => region.photos.length > 0).map((region) => ({
      id: region.id,
      label: region.shortTitle,
      count: region.photos.length,
    })),
  ];

  const photos =
    filter === "semua"
      ? PHOTO_LIST
      : PHOTO_LIST.filter((photo) => photo.region === filter);

  return (
    <div className="p-4 sm:p-5">
      <div
        className="flex flex-wrap gap-1.5"
        role="group"
        aria-label="Saring foto berdasarkan kawasan"
      >
        {filters.map((item) => {
          const selected = filter === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={selected}
              className={cn(
                "flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.04em] transition sm:min-h-8",
                selected
                  ? "border-ink bg-ink text-paper"
                  : "border-clay bg-paper text-umber hover:border-umber/40 hover:text-ink",
              )}
            >
              {item.label}
              <span
                className={cn(
                  "text-[9px]",
                  selected ? "text-paper/70" : "text-umber",
                )}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 font-mono text-[9px] tracking-[0.1em] text-umber">
        {photos.length} foto dari arsip Semarang
      </p>

      <PhotoGallery
        photos={photos}
        columns={3}
        onlyOn={onlyOn}
        className="mt-3"
        sizes="(max-width: 768px) 50vw, 250px"
      />

      <p className="mt-4 border-t border-clay pt-3 text-[10px] leading-4 text-umber">
        Semua foto berasal dari Unsplash dan digunakan dengan kredit lengkap.
        Buka foto untuk membaca cerita dan mengunjungi halaman fotografer.
      </p>
    </div>
  );
}
