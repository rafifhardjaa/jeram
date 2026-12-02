"use client";

import { animate, m, useDragControls, useMotionValue } from "motion/react";
import { useEffect, type ReactNode, type RefObject } from "react";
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
  const maximizedWindows = useWindowStore((state) => state.maximizedWindows);
  const focusWindow = useWindowStore((state) => state.focusWindow);
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow);
  const toggleMaximize = useWindowStore((state) => state.toggleMaximize);
  const closeWindow = useWindowStore((state) => state.closeWindow);

  const dragControls = useDragControls();
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const meta = getWindowMeta(id);
  const maximized = maximizedWindows.includes(id);

  const orderIndex = openWindows.indexOf(id);
  const isMinimized = minimizedWindows.includes(id);

  useEffect(() => {
    if (!maximized) {
      return;
    }

    animate(dragX, 0, { type: "spring", stiffness: 420, damping: 38 });
    animate(dragY, 0, { type: "spring", stiffness: 420, damping: 38 });
  }, [dragX, dragY, maximized]);

  if (orderIndex === -1 || isMinimized) {
    return null;
  }

  const visibleWindows = openWindows.filter(
    (windowId) => !minimizedWindows.includes(windowId),
  );
  const isActive = visibleWindows.at(-1) === id;

  return (
    <m.section
      drag={!maximized}
      dragControls={dragControls}
      dragListener={false}
      dragConstraints={canvasRef}
      dragElastic={0.03}
      dragMomentum={false}
      layout
      onPointerDownCapture={() => focusWindow(id)}
      initial={{ opacity: 0, scale: 0.9, y: 22 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 12 }}
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 30,
        mass: 0.8,
        layout: { type: "spring", stiffness: 280, damping: 32 },
      }}
      style={{
        left: maximized ? undefined : `${meta.position.x * 100}%`,
        top: maximized ? undefined : `${meta.position.y * 100}%`,
        x: dragX,
        y: dragY,
        zIndex: 20 + orderIndex,
        transformOrigin: "bottom center",
      }}
      aria-labelledby={`window-title-${id}`}
      data-window-id={id}
      data-maximized={maximized ? "true" : "false"}
      className={cn(
        "pointer-events-auto absolute flex flex-col overflow-hidden border border-[var(--ui-clay)] bg-paper",
        maximized
          ? "inset-x-0 top-0 bottom-20 rounded-xl"
          : cn("rounded-[11px]", meta.sizeClass),
        isActive ? "shadow-window-active" : "shadow-window",
      )}
    >
      <header
        onPointerDown={(event) => dragControls.start(event)}
        onDoubleClick={() => toggleMaximize(id)}
        className="glass-titlebar flex h-8 shrink-0 cursor-grab touch-none items-center border-b border-[var(--ui-clay)] px-3 select-none active:cursor-grabbing"
      >
        <div className="flex w-16 shrink-0 items-center">
          <WindowControls
            title={meta.title}
            maximized={maximized}
            onMinimize={() => minimizeWindow(id)}
            onMaximize={() => toggleMaximize(id)}
            onClose={() => closeWindow(id)}
          />
        </div>
        <h2
          id={`window-title-${id}`}
          className="min-w-0 flex-1 truncate text-center font-display text-[11px] leading-none font-semibold text-ink/90"
        >
          {meta.title}
        </h2>
        <span aria-hidden="true" className="w-16 shrink-0" />
      </header>

      <div className="scroll-window min-h-0 flex-1 overflow-y-auto bg-paper">
        {children}
      </div>

      {id === "finder" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-paper via-paper/70 to-transparent"
        />
      ) : null}
    </m.section>
  );
}
