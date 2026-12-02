"use client";

import {
  BookOpen,
  Egg,
  Images,
  Landmark,
  Map,
  MapPin,
  MoonStar,
  RotateCcw,
  ScrollText,
  Store,
} from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { LiveClock } from "@/components/ui/LiveClock";
import { REGIONS } from "@/data/regions";
import { WINDOW_META } from "@/lib/windows";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";
import type { RegionId, WindowId } from "@/types/culture";

const REGION_ICONS: Record<RegionId, typeof Landmark> = {
  "kota-lama": Landmark,
  pecinan: Store,
  kauman: MoonStar,
  warak: Egg,
};

const UTILITY_ITEMS: Array<{
  id: Extract<WindowId, "cerita" | "galeri" | "peta" | "kamus">;
  label: string;
  icon: typeof Images;
}> = [
  { id: "cerita", label: "Cerita Kota", icon: ScrollText },
  { id: "galeri", label: "Galeri Foto", icon: Images },
  { id: "peta", label: "Peta Kota", icon: Map },
  { id: "kamus", label: "Kamus Semarang", icon: BookOpen },
];

interface DockIconProps {
  label: string;
  active: boolean;
  open: boolean;
  accentSoft?: string;
  accentInk?: string;
  badge?: string;
  icon: typeof Images;
  onClick: () => void;
}

function DockIcon({
  label,
  active,
  open,
  accentSoft,
  accentInk,
  badge,
  icon: Icon,
  onClick,
}: DockIconProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={active ? `Minimalkan jendela ${label}` : `Buka jendela ${label}`}
      aria-pressed={open}
      title={label}
      className={cn(
        "group relative grid size-11 shrink-0 place-items-center rounded-2xl border transition duration-200 ease-out",
        "hover:-translate-y-1.5 hover:scale-110 focus-visible:-translate-y-1.5 focus-visible:scale-110",
        active
          ? "border-transparent shadow-window text-paper"
          : open
            ? "border-transparent text-ink"
            : "border-clay/70 bg-paper/70 text-umber hover:text-ink",
      )}
      style={
        active
          ? { backgroundColor: accentInk ?? "#261E18" }
          : open
            ? { backgroundColor: accentSoft ?? "#F3E4D8", color: accentInk }
            : undefined
      }
    >
      <Icon className="size-[18px]" strokeWidth={1.9} aria-hidden="true" />
      {badge ? (
        <span
          aria-hidden="true"
          className={cn(
            "absolute -top-1 -right-1 rounded-full px-1 font-mono text-[8px] leading-tight tracking-[0.04em]",
            active ? "bg-paper/25 text-paper" : "bg-ink/85 text-paper",
          )}
        >
          {badge}
        </span>
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-1 size-1 rounded-full transition",
          open ? "bg-ink/70" : "bg-transparent",
        )}
      />
    </button>
  );
}

export function BottomDock() {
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
    <footer className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-4">
      <div className="pointer-events-auto flex max-w-full items-end gap-1 rounded-[1.35rem] border border-clay/90 bg-paper/80 p-1.5 shadow-float backdrop-blur-xl sm:gap-1.5 sm:p-2">
        <div className="hidden shrink-0 items-center gap-2 pr-2 pl-1 lg:flex">
          <BrandMark />
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-sm leading-none font-bold text-ink">
              Semarang OS
            </span>
            <span className="mt-1 truncate font-mono text-[8px] tracking-[0.14em] text-umber uppercase">
              Kota yang Menumpuk Dirinya
            </span>
          </div>
        </div>

        <span className="mx-1 hidden h-9 w-px shrink-0 self-center bg-clay lg:block" />

        <nav
          aria-label="Dock jendela"
          className="flex min-w-0 items-center gap-0.5 sm:gap-1"
        >
          {REGIONS.map((region) => {
            const Icon = REGION_ICONS[region.id];

            return (
              <DockIcon
                key={region.id}
                label={`${region.number} ${region.title}`}
                icon={Icon}
                badge={region.number}
                open={isOpen(region.id)}
                active={activeWindow === region.id}
                accentSoft={region.accentSoft}
                accentInk={region.accentInk}
                onClick={() => toggleWindow(region.id)}
              />
            );
          })}

          <span className="mx-0.5 h-8 w-px shrink-0 self-center bg-clay" />

          {UTILITY_ITEMS.map((item) => {
            const meta = WINDOW_META[item.id];

            return (
              <DockIcon
                key={item.id}
                label={item.label}
                icon={item.icon}
                open={isOpen(item.id)}
                active={activeWindow === item.id}
                accentSoft={meta.accentSoft}
                accentInk={meta.accentInk}
                onClick={() => toggleWindow(item.id)}
              />
            );
          })}
        </nav>

        <span className="mx-1 hidden h-9 w-px shrink-0 self-center bg-clay xl:block" />

        <div className="hidden shrink-0 flex-col items-end justify-center gap-0.5 self-center pr-1 xl:flex">
          <LiveClock className="font-mono text-[10px] tracking-[0.06em] text-ink" />
          <span className="flex items-center gap-1 font-mono text-[9px] tracking-[0.04em] text-umber">
            <MapPin className="size-3" aria-hidden="true" />
            06°58&apos;S 110°25&apos;E
          </span>
        </div>

        <button
          type="button"
          onClick={resetLayout}
          aria-label="Atur ulang tata letak jendela"
          title="Atur ulang tata letak"
          className="grid size-11 shrink-0 place-items-center self-center rounded-2xl border border-clay bg-paper text-umber transition hover:-translate-y-1.5 hover:scale-110 hover:text-ink focus-visible:-translate-y-1.5 focus-visible:scale-110"
        >
          <RotateCcw className="size-[18px]" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
