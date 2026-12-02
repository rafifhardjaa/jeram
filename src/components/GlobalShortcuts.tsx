"use client";

import { useEffect } from "react";
import { REGION_ORDER } from "@/data/regions";
import { useWindowStore } from "@/store/useWindowStore";

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}

export function GlobalShortcuts() {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const state = useWindowStore.getState();

      if (state.activePhotoId) {
        if (event.key === "Escape") {
          event.preventDefault();
          state.closePhoto();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          state.stepPhoto(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          state.stepPhoto(1);
        }

        return;
      }

      if (isTypingTarget(event.target)) {
        return;
      }

      if (!window.matchMedia("(min-width: 768px)").matches) {
        return;
      }

      if (event.key === "Escape") {
        const activeWindow = [...state.openWindows]
          .reverse()
          .find((id) => !state.minimizedWindows.includes(id));

        if (activeWindow) {
          event.preventDefault();
          state.closeWindow(activeWindow);
        }

        return;
      }

      const regionIndex = ["1", "2", "3", "4"].indexOf(event.key);

      if (regionIndex !== -1) {
        event.preventDefault();
        state.toggleWindow(REGION_ORDER[regionIndex]);
        return;
      }

      if (event.key.toLowerCase() === "c") {
        event.preventDefault();
        state.toggleWindow("cerita");
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
