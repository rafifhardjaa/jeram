"use client";

import { AnimatePresence, MotionConfig } from "motion/react";
import { useRef } from "react";
import { BottomDock } from "@/components/desktop/BottomDock";
import { CultureWindow } from "@/components/desktop/CultureWindow";
import { DesktopIcons } from "@/components/desktop/DesktopIcons";
import { MenuBar } from "@/components/desktop/MenuBar";
import { WindowContent } from "@/components/desktop/WindowContent";
import { Wallpaper } from "@/components/ui/Wallpaper";
import { useWindowStore } from "@/store/useWindowStore";

export function DesktopShell() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const openWindows = useWindowStore((state) => state.openWindows);
  const layoutEpoch = useWindowStore((state) => state.layoutEpoch);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-[100svh] min-h-[640px] overflow-hidden bg-canvas">
        <Wallpaper />

        <MenuBar />

        <DesktopIcons />

        <div
          ref={canvasRef}
          role="region"
          aria-label="Meja kerja Semarang OS"
          className="pointer-events-none absolute inset-x-0 top-7 bottom-0 z-20"
        >
          <AnimatePresence initial={false}>
            {openWindows.map((id) => (
              <CultureWindow
                key={`${id}-${layoutEpoch}`}
                id={id}
                canvasRef={canvasRef}
              >
                <WindowContent id={id} />
              </CultureWindow>
            ))}
          </AnimatePresence>
        </div>

        <BottomDock />
      </div>
    </MotionConfig>
  );
}
