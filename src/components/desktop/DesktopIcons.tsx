"use client";

import { m } from "motion/react";
import { useRef, useState } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { DESKTOP_ITEMS, type DesktopItem } from "@/data/desktopItems";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/useUIStore";
import { useWindowStore } from "@/store/useWindowStore";

export function DesktopIcons() {
  const openWindow = useWindowStore((state) => state.openWindow);
  const visitRegion = useWindowStore((state) => state.visitRegion);
  const setActiveDoc = useWindowStore((state) => state.setActiveDoc);
  const desktopEpoch = useUIStore((state) => state.desktopEpoch);
  const [selected, setSelected] = useState<string | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  function launch(item: DesktopItem) {
    if (item.region) {
      visitRegion(item.region);
      openWindow("finder");
      return;
    }

    if (item.document) {
      setActiveDoc(item.document);
      openWindow("textedit");
      return;
    }

    if (item.target) {
      openWindow(item.target);
    }
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 top-7 bottom-24 z-10">
      <div
        key={desktopEpoch}
        ref={railRef}
        dir="rtl"
        className="desktop-icon-grid pointer-events-auto absolute top-12 right-6 grid gap-x-4 gap-y-3"
      >
        {DESKTOP_ITEMS.map((item) => (
          <m.button
            key={item.id}
            type="button"
            dir="ltr"
            drag
            dragConstraints={railRef}
            dragMomentum={false}
            dragElastic={0}
            whileDrag={{ scale: 1.04, zIndex: 40 }}
            onClick={() => setSelected(item.id)}
            onDoubleClick={() => launch(item)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                launch(item);
              }
            }}
            aria-label={`Buka ${item.hint} (${item.label})`}
            title={`${item.label} · klik dua kali untuk membuka`}
            className={cn(
              "flex h-[104px] w-[104px] cursor-grab touch-none flex-col items-center justify-center gap-1.5 rounded-lg p-1.5 text-center select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:cursor-grabbing",
              selected === item.id
                ? "bg-white/20 ring-1 ring-white/40"
                : "hover:bg-white/10",
            )}
          >
            <AppIcon name={item.icon} className="size-11" />
            <span className="line-clamp-2 w-[92px] rounded bg-black/75 px-1 py-0.5 text-[9.5px] leading-snug font-medium break-words text-white backdrop-blur-md [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]">
              {item.label}
            </span>
          </m.button>
        ))}
      </div>
    </div>
  );
}
