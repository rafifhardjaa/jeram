"use client";

import { AnimatePresence, MotionConfig } from "motion/react";
import { useRef } from "react";
import { CultureWindow } from "@/components/desktop/CultureWindow";
import { DesktopIcons } from "@/components/desktop/DesktopIcon";
import { StatusBar } from "@/components/desktop/StatusBar";
import { TopPillBar } from "@/components/desktop/TopPillBar";
import { WindowContent } from "@/components/desktop/WindowContent";
import { Skyline } from "@/components/ui/Skyline";
import { useWindowStore } from "@/store/useWindowStore";

export function DesktopShell() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const openWindows = useWindowStore((state) => state.openWindows);
  const layoutEpoch = useWindowStore((state) => state.layoutEpoch);

  return (
    <MotionConfig reducedMotion="user">
      <div className="canvas-lines relative h-[100svh] min-h-[640px] overflow-hidden bg-canvas">
        <div
          className="pointer-events-none absolute top-[11%] right-[7%] z-0 size-72 rounded-full border border-marigold/25 bg-marigold/10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[13%] right-[9%] z-0 size-48 rounded-full border border-marigold/20"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[42vh] min-h-[240px]">
          <Skyline />
        </div>

        <TopPillBar />
        <DesktopIcons />

        <div
          ref={canvasRef}
          role="region"
          aria-label="Meja kerja Semarang OS"
          className="pointer-events-none absolute inset-0 z-20"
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

        <StatusBar />
      </div>
    </MotionConfig>
  );
}
