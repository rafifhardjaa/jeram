"use client";

import { m, useDragControls } from "motion/react";
import type { ReactNode, RefObject } from "react";
import { WindowControls } from "@/components/ui/WindowControls";
import { getWindowMeta } from "@/lib/windows";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";
import type { WindowId } from "@/types/culture";

interface CultureWindowProps {
  id: WindowId;
  canvasRef: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}

export function CultureWindow({
  id,
  canvasRef,
  children,
}: CultureWindowProps) {
  const openWindows = useWindowStore((state) => state.openWindows);
  const minimizedWindows = useWindowStore((state) => state.minimizedWindows);
  const focusWindow = useWindowStore((state) => state.focusWindow);
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow);
  const closeWindow = useWindowStore((state) => state.closeWindow);

  const dragControls = useDragControls();
  const meta = getWindowMeta(id);

  const orderIndex = openWindows.indexOf(id);
  const isMinimized = minimizedWindows.includes(id);

  if (orderIndex === -1 || isMinimized) {
    return null;
  }

  const visibleWindows = openWindows.filter(
    (windowId) => !minimizedWindows.includes(windowId),
  );
  const isActive = visibleWindows.at(-1) === id;

  return (
    <m.section
      drag
      dragControls={dragControls}
      dragListener={false}
      dragConstraints={canvasRef}
      dragElastic={0.04}
      dragMomentum={false}
      onPointerDownCapture={() => focusWindow(id)}
      initial={{ opacity: 0, scale: 0.97, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 6 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      style={{
        left: `${meta.position.x * 100}%`,
        top: `${meta.position.y * 100}%`,
        zIndex: 20 + orderIndex,
      }}
      aria-labelledby={`window-title-${id}`}
      className={cn(
        "pointer-events-auto absolute flex flex-col overflow-hidden rounded-[10px] border border-clay bg-paper",
        meta.sizeClass,
        isActive ? "shadow-window-active" : "shadow-window",
      )}
    >
      <header
        onPointerDown={(event) => dragControls.start(event)}
        className="flex h-9 shrink-0 cursor-grab touch-none items-center border-b border-clay/70 bg-paper px-3 select-none active:cursor-grabbing"
      >
        <WindowControls
          title={meta.title}
          onMinimize={() => minimizeWindow(id)}
          onClose={() => closeWindow(id)}
        />
        <h2
          id={`window-title-${id}`}
          className="min-w-0 flex-1 truncate px-2 text-center font-display text-[12px] leading-none font-semibold text-ink"
        >
          {meta.title}
        </h2>
        <span aria-hidden="true" className="w-[38px] shrink-0" />
      </header>

      <div className="scroll-window min-h-0 flex-1 overflow-y-auto">
        {children}
      </div>
    </m.section>
  );
}
