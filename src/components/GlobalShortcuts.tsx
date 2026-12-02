"use client";

import { useEffect } from "react";
import { REGION_ORDER } from "@/data/regions";
import { useNotesStore } from "@/store/useNotesStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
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

function activeWindow(): ReturnType<typeof useWindowStore.getState>["openWindows"][number] | null {
  const state = useWindowStore.getState();
  const visible = state.openWindows.filter(
    (id) => !state.minimizedWindows.includes(id),
  );

  return visible.at(-1) ?? null;
}

export function GlobalShortcuts() {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const ui = useUIStore.getState();
      const windows = useWindowStore.getState();
      const settings = useSettingsStore.getState();

      if ((event.metaKey || event.ctrlKey) && event.code === "Space") {
        event.preventDefault();
        ui.toggleSpotlight();
        return;
      }

      if (event.key === "Escape") {
        if (ui.spotlightOpen) {
          event.preventDefault();
          ui.closeSpotlight();
          return;
        }

        if (ui.controlCenterOpen) {
          event.preventDefault();
          ui.closeControlCenter();
          return;
        }

        if (ui.openMenu) {
          event.preventDefault();
          ui.setOpenMenu(null);
          return;
        }

        if (windows.activePhotoId) {
          event.preventDefault();
          windows.closePhoto();
          return;
        }

        if (isTypingTarget(event.target)) {
          return;
        }

        const current = activeWindow();

        if (current) {
          event.preventDefault();
          windows.closeWindow(current);
        }

        return;
      }

      const mod = event.metaKey || event.ctrlKey;
      const alt = event.altKey;

      if (!mod && !alt) {
        return;
      }

      if (event.code === "KeyW") {
        event.preventDefault();
        const current = activeWindow();

        if (current) {
          windows.closeWindow(current);
        }

        return;
      }

      if (event.code === "KeyN") {
        event.preventDefault();
        windows.openWindow("catatan");
        useNotesStore.getState().addNote();
        return;
      }

      if (event.code === "Comma") {
        event.preventDefault();
        ui.setSettingsPane("display");
        windows.openWindow("pengaturan");
        return;
      }

      if (event.code === "KeyD" && (alt || (mod && event.shiftKey))) {
        event.preventDefault();
        settings.toggleTheme();
        return;
      }

      if (mod || alt) {
        const index = ["Digit1", "Digit2", "Digit3", "Digit4"].indexOf(
          event.code,
        );

        if (index !== -1) {
          event.preventDefault();
          windows.visitRegion(REGION_ORDER[index]);
          windows.openWindow("finder");
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
