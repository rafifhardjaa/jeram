"use client";

import { BrandMark } from "@/components/ui/BrandMark";
import { LiveClock } from "@/components/ui/LiveClock";

export function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-clay/70 bg-canvas/90 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 py-3">
        <BrandMark className="size-9" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm leading-none font-semibold text-ink">
            Semarang OS
          </p>
          <p className="mt-1 truncate font-mono text-[8px] tracking-[0.14em] text-umber uppercase">
            Kota yang Menumpuk Dirinya
          </p>
        </div>
        <div className="shrink-0 text-right">
          <LiveClock className="font-mono text-[10px] tracking-[0.04em] text-ink" />
          <p className="mt-0.5 font-mono text-[8px] tracking-[0.04em] text-umber">
            06°58&apos;S 110°25&apos;E
          </p>
        </div>
      </div>
    </header>
  );
}
