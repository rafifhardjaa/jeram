"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { GoogleMapEmbed } from "@/components/widgets/GoogleMapEmbed";
import { REGION_MAP, REGIONS } from "@/data/regions";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";
import type { RegionId } from "@/types/culture";

export function MapWindow() {
  const [selectedId, setSelectedId] = useState<RegionId>("kota-lama");
  const openWindow = useWindowStore((state) => state.openWindow);
  const visitRegion = useWindowStore((state) => state.visitRegion);
  const selected = REGION_MAP[selectedId];

  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap gap-1.5">
        {REGIONS.map((region) => {
          const active = region.id === selectedId;

          return (
            <button
              key={region.id}
              type="button"
              onClick={() => setSelectedId(region.id)}
              aria-pressed={active}
              className={cn(
                "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] transition",
                active ? "border-transparent text-paper" : "border-clay text-umber hover:text-ink",
              )}
              style={active ? { backgroundColor: region.accentInk } : undefined}
            >
              <span aria-hidden="true" className="size-1.5 rounded-full" style={{ backgroundColor: region.accentColor }} />
              {region.number} {region.shortTitle}
            </button>
          );
        })}
      </div>

      <GoogleMapEmbed
        query={selected.mapQuery}
        label={selected.shortTitle}
        className="mt-3"
      />

      <p className="mt-2 font-mono text-[9px] tracking-[0.06em] text-umber">
        Peta asli dari Google Maps. Pilih kawasan untuk memindahkan titiknya.
      </p>

      <div className="mt-3 rounded-xl border border-clay bg-paper p-3.5">
        <p className="font-mono text-[9px] tracking-[0.14em] text-umber uppercase">
          Lapisan {selected.number} · {selected.era}
        </p>
        <h3 className="mt-1 font-display text-xl leading-tight font-bold text-ink">
          {selected.title}
        </h3>
        <p className="mt-1.5 text-xs leading-5 text-umber">{selected.summary}</p>
        <button
          type="button"
          onClick={() => {
            visitRegion(selected.id);
            openWindow("finder");
          }}
          className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] text-paper transition hover:bg-umber"
        >
          Buka di Finder
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
