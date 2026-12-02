"use client";

import {
  BookOpen,
  Egg,
  Images,
  Landmark,
  Map,
  MoonStar,
  RotateCcw,
  ScrollText,
  Store,
} from "lucide-react";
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
  accentInk: string;
  icon: typeof Images;
  onClick: () => void;
}

function DockIcon({
  label,
  active,
  open,
  accentInk,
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
        "group relative grid size-11 shrink-0 place-items-center rounded-[12px] border border-ink/10 bg-paper transition duration-200 ease-out",
        "hover:-translate-y-1 hover:scale-105 focus-visible:-translate-y-1 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper",
        active
          ? "-translate-y-0.5 shadow-[0_6px_14px_-6px_rgba(0,0,0,0.45)]"
          : "shadow-[0_2px_5px_-2px_rgba(0,0,0,0.35)]",
      )}
    >
      <Icon
        className="size-[18px]"
        strokeWidth={1.8}
        style={{ color: accentInk }}
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-1.5 size-1 rounded-full transition",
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
    <footer className="pointer-events-none fixed inset-x-0 bottom-2 z-40 flex justify-center px-3 sm:bottom-3">
      <div className="pointer-events-auto flex items-end gap-1 rounded-[1.35rem] border border-paper/45 bg-paper/35 p-1.5 shadow-float backdrop-blur-2xl">
        <nav
          aria-label="Dock jendela"
          className="flex min-w-0 items-center gap-1"
        >
          {REGIONS.map((region) => (
            <DockIcon
              key={region.id}
              label={`${region.number} ${region.title}`}
              icon={REGION_ICONS[region.id]}
              open={isOpen(region.id)}
              active={activeWindow === region.id}
              accentInk={region.accentInk}
              onClick={() => toggleWindow(region.id)}
            />
          ))}

          <span
            aria-hidden="true"
            className="mx-1 h-7 w-px shrink-0 self-center bg-ink/20"
          />

          {UTILITY_ITEMS.map((item) => {
            const meta = WINDOW_META[item.id];

            return (
              <DockIcon
                key={item.id}
                label={item.label}
                icon={item.icon}
                open={isOpen(item.id)}
                active={activeWindow === item.id}
                accentInk={meta.accentInk}
                onClick={() => toggleWindow(item.id)}
              />
            );
          })}
        </nav>

        <span
          aria-hidden="true"
          className="mx-0.5 h-7 w-px shrink-0 self-center bg-ink/20"
        />

        <button
          type="button"
          onClick={resetLayout}
          aria-label="Atur ulang tata letak jendela"
          title="Atur ulang tata letak"
          className="grid size-11 shrink-0 place-items-center rounded-[12px] border border-ink/10 bg-paper text-umber shadow-[0_2px_5px_-2px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:scale-105 hover:text-ink focus-visible:-translate-y-1 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        >
          <RotateCcw className="size-[18px]" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
