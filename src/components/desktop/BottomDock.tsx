"use client";

import {
  m,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { AppIcon } from "@/components/ui/AppIcon";
import { DOCK_APPS, type DockApp } from "@/data/apps";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";

interface DockIconProps {
  app: DockApp;
  open: boolean;
  mouseX: MotionValue<number>;
  onOpen: () => void;
}

const BASE_SIZE = 46;
const MAX_SIZE = 64;

function DockIcon({ app, open, mouseX, onOpen }: DockIconProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();

    if (!bounds || !Number.isFinite(x)) {
      return 240;
    }

    return Math.abs(x - (bounds.left + bounds.width / 2));
  });

  const size = useSpring(
    useTransform(distance, [0, 110], [MAX_SIZE, BASE_SIZE]),
    { stiffness: 360, damping: 26, mass: 0.6 },
  );

  return (
    <m.button
      ref={ref}
      type="button"
      onClick={onOpen}
      aria-label={`Buka ${app.label}`}
      className="group relative grid shrink-0 place-items-end focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      style={{ width: size, height: size }}
    >
      <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-10 -translate-x-1/2 rounded-md border border-[var(--ui-glass-border)] bg-[var(--ui-glass-strong)] px-2 py-1 text-[10px] font-semibold whitespace-nowrap text-ink opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
        {app.label}
      </span>
      <AppIcon name={app.icon} className="size-full" />
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-1 size-1 rounded-full transition",
          open ? "bg-ink/80" : "bg-transparent",
        )}
      />
    </m.button>
  );
}

export function BottomDock() {
  const openWindows = useWindowStore((state) => state.openWindows);
  const openWindow = useWindowStore((state) => state.openWindow);
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY);

  return (
    <footer className="pointer-events-none fixed inset-x-0 bottom-1.5 z-40 flex justify-center px-3">
      <div
        className="glass-panel pointer-events-auto flex items-end gap-2.5 rounded-2xl px-2.5 py-2"
        onPointerMove={(event) => mouseX.set(event.clientX)}
        onPointerLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
      >
        <nav aria-label="Dock aplikasi" className="flex items-end gap-2.5">
          {DOCK_APPS.map((app) => (
            <DockIcon
              key={app.id}
              app={app}
              open={openWindows.includes(app.id)}
              mouseX={mouseX}
              onOpen={() => openWindow(app.id)}
            />
          ))}
        </nav>
      </div>
    </footer>
  );
}
