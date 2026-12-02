"use client";

import {
  BookOpen,
  Images,
  Map,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { LiveClock } from "@/components/ui/LiveClock";
import { REGIONS } from "@/data/regions";
import { WINDOW_META } from "@/lib/windows";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";
import type { WindowId } from "@/types/culture";

const UTILITY_WINDOWS: Array<{
  id: Extract<WindowId, "galeri" | "peta" | "kamus">;
  label: string;
  icon: typeof Images;
}> = [
  { id: "galeri", label: "Galeri Foto", icon: Images },
  { id: "peta", label: "Peta Lapisan", icon: Map },
  { id: "kamus", label: "Kamus Semarang", icon: BookOpen },
];

export function TopPillBar() {
  const openWindows = useWindowStore((state) => state.openWindows);
  const minimizedWindows = useWindowStore((state) => state.minimizedWindows);
  const toggleWindow = useWindowStore((state) => state.toggleWindow);
  const resetLayout = useWindowStore((state) => state.resetLayout);

  const activeWindow =
    [...openWindows]
      .reverse()
      .find((windowId) => !minimizedWindows.includes(windowId)) ?? null;

  function isOpen(id: WindowId): boolean {
    return openWindows.includes(id) && !minimizedWindows.includes(id);
  }

  return (
    <header className="pointer-events-none absolute inset-x-0 top-3 z-40 flex justify-center px-3 sm:top-4 sm:px-5">
      <div className="pointer-events-auto flex w-full max-w-[1180px] items-center gap-1 rounded-full border border-clay/90 bg-paper/85 p-1.5 shadow-float backdrop-blur-xl sm:gap-2 sm:p-2">
        <div className="flex min-w-0 items-center gap-2 pr-1 pl-1 sm:pl-2">
          <BrandMark />
          <div className="hidden min-w-0 flex-col sm:flex">
            <span className="truncate font-display text-[15px] leading-none font-semibold text-ink">
              Semarang OS
            </span>
            <span className="mt-1 truncate font-mono text-[8px] tracking-[0.14em] text-umber uppercase">
              Kota yang Menumpuk Dirinya
            </span>
          </div>
        </div>

        <span className="mx-0.5 hidden h-8 w-px shrink-0 bg-clay lg:block" />

        <nav
          aria-label="Dock kawasan budaya"
          className="flex min-w-0 items-center gap-0.5 sm:gap-1"
        >
          {REGIONS.map((region) => {
            const opened = isOpen(region.id);
            const active = activeWindow === region.id;

            return (
              <button
                key={region.id}
                type="button"
                onClick={() => toggleWindow(region.id)}
                aria-pressed={opened}
                aria-label={
                  active
                    ? `${region.number} ${region.title}: minimalkan jendela`
                    : `${region.number} ${region.title}: buka atau fokuskan jendela`
                }
                title={`${region.number} ${region.title}`}
                className={cn(
                  "flex h-10 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[11px] font-semibold transition sm:px-3",
                  active
                    ? "text-paper shadow-sm"
                    : opened
                      ? "text-ink"
                      : "text-umber hover:bg-canvas hover:text-ink",
                )}
                style={
                  active
                    ? { backgroundColor: region.accentInk }
                    : opened
                      ? { backgroundColor: region.accentSoft, color: region.accentInk }
                      : undefined
                }
              >
                <span className="font-mono text-[9px] tracking-[0.08em]">
                  {region.number}
                </span>
                <span className="hidden md:inline">{region.shortTitle}</span>
                <span className="md:hidden">{region.shortTitle.slice(0, 3)}</span>
              </button>
            );
          })}
        </nav>

        <span className="mx-0.5 hidden h-8 w-px shrink-0 bg-clay sm:block" />

        <nav
          aria-label="Aplikasi meja kerja"
          className="flex shrink-0 items-center gap-0.5"
        >
          {UTILITY_WINDOWS.map((item) => {
            const Icon = item.icon;
            const opened = isOpen(item.id);
            const active = activeWindow === item.id;
            const meta = WINDOW_META[item.id];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleWindow(item.id)}
                aria-label={
                  active
                    ? `Minimalkan jendela ${item.label}`
                    : `Buka atau fokuskan jendela ${item.label}`
                }
                title={item.label}
                aria-pressed={opened}
                className={cn(
                  "grid size-10 place-items-center rounded-full transition",
                  active
                    ? "bg-ink text-paper"
                    : opened
                      ? "text-ink"
                      : "text-umber hover:bg-canvas hover:text-ink",
                )}
                style={
                  active
                    ? undefined
                    : opened
                      ? { backgroundColor: meta.accentSoft, color: meta.accentInk }
                      : undefined
                }
              >
                <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
              </button>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 pl-1">
          <div className="hidden items-center gap-3 xl:flex">
            <LiveClock className="font-mono text-[10px] tracking-[0.06em] text-ink" />
            <span className="flex items-center gap-1 font-mono text-[10px] tracking-[0.04em] text-umber">
              <MapPin className="size-3" aria-hidden="true" />
              06°58&apos;S 110°25&apos;E
            </span>
          </div>
          <button
            type="button"
            onClick={resetLayout}
            aria-label="Atur ulang tata letak jendela"
            title="Atur ulang tata letak"
            className="grid size-10 place-items-center rounded-full border border-clay bg-paper text-umber transition hover:bg-canvas hover:text-ink"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
