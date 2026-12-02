"use client";

import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { LiveClock } from "@/components/ui/LiveClock";
import { REGIONS } from "@/data/regions";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";
import type { WindowId } from "@/types/culture";

const UTILITY_MENU: Array<{ id: WindowId; label: string }> = [
  { id: "cerita", label: "Cerita" },
  { id: "galeri", label: "Galeri" },
  { id: "peta", label: "Peta" },
  { id: "kamus", label: "Kamus" },
];

export function MenuBar() {
  const toggleWindow = useWindowStore((state) => state.toggleWindow);
  const openWindows = useWindowStore((state) => state.openWindows);

  return (
    <header
      className="absolute inset-x-0 top-0 z-40 flex h-9 items-center gap-1 bg-ink/70 px-2.5 text-paper backdrop-blur-md sm:px-3"
      aria-label="Menu meja kerja"
    >
      <Link
        href="/"
        className="flex shrink-0 items-center gap-1.5 rounded px-1 py-0.5 transition hover:bg-paper/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
      >
        <BrandMark className="size-5 rounded-md border-paper/40" />
        <span className="font-display text-[12px] font-bold tracking-[-0.01em]">
          Semarang OS
        </span>
      </Link>

      <nav aria-label="Jendela" className="flex min-w-0 items-center">
        {REGIONS.map((region) => (
          <MenuButton
            key={region.id}
            open={openWindows.includes(region.id)}
            onClick={() => toggleWindow(region.id)}
          >
            {region.shortTitle}
          </MenuButton>
        ))}
        <span
          aria-hidden="true"
          className="mx-1 h-3.5 w-px shrink-0 bg-paper/30"
        />
        {UTILITY_MENU.map((item) => (
          <MenuButton
            key={item.id}
            open={openWindows.includes(item.id)}
            onClick={() => toggleWindow(item.id)}
          >
            {item.label}
          </MenuButton>
        ))}
      </nav>

      <div className="ml-auto flex shrink-0 items-center gap-3 font-mono text-[10px] tracking-[0.05em]">
        <span className="hidden tracking-[0.02em] text-paper/80 lg:inline">
          06°58&apos;S 110°25&apos;E
        </span>
        <Link
          href="/privacy-policy"
          className="hidden rounded px-1 py-0.5 transition hover:bg-paper/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper sm:inline"
        >
          Privasi
        </Link>
        <LiveClock className="tabular-nums" />
      </div>
    </header>
  );
}

function MenuButton({
  open,
  onClick,
  children,
}: {
  open: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={open}
      className={cn(
        "rounded px-2 py-1 text-[11px] transition hover:bg-paper/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper",
        open ? "bg-paper/10 text-paper" : "text-paper/85",
      )}
    >
      {children}
    </button>
  );
}
