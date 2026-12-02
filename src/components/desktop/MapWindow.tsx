"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { MapCanvas } from "@/components/widgets/MapCanvas";
import { REGION_MAP } from "@/data/regions";
import { useWindowStore } from "@/store/useWindowStore";
import type { RegionId } from "@/types/culture";

export function MapWindow() {
  const [selectedId, setSelectedId] = useState<RegionId>("kota-lama");
  const toggleWindow = useWindowStore((state) => state.toggleWindow);
  const selected = REGION_MAP[selectedId];

  return (
    <div className="p-4 sm:p-5">
      <MapCanvas selectedId={selectedId} onSelect={setSelectedId} />

      <p className="mt-2 font-mono text-[9px] tracking-[0.06em] text-umber">
        Peta imajiner lapisan budaya, bukan batas administrasi.
      </p>

      <div className="mt-3 rounded-xl border border-clay bg-paper p-3.5">
        <p className="font-mono text-[9px] tracking-[0.14em] text-umber uppercase">
          Lapisan {selected.number} · {selected.era}
        </p>
        <h3 className="mt-1 font-display text-xl leading-tight text-ink">
          {selected.title}
        </h3>
        <p className="mt-1.5 text-xs leading-5 text-umber">{selected.summary}</p>
        <button
          type="button"
          onClick={() => toggleWindow(selected.id)}
          className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 font-mono text-[10px] tracking-[0.04em] text-paper transition hover:bg-umber"
        >
          Buka jendela {selected.shortTitle}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
