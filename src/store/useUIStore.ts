"use client";

import { create } from "zustand";

export type SettingsPane = "display" | "about";

interface UIState {
  spotlightOpen: boolean;
  controlCenterOpen: boolean;
  openMenu: string | null;
  settingsPane: SettingsPane;
  desktopEpoch: number;
  openSpotlight: () => void;
  closeSpotlight: () => void;
  toggleSpotlight: () => void;
  openControlCenter: () => void;
  closeControlCenter: () => void;
  toggleControlCenter: () => void;
  setOpenMenu: (menu: string | null) => void;
  setSettingsPane: (pane: SettingsPane) => void;
  resetDesktopIcons: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  spotlightOpen: false,
  controlCenterOpen: false,
  openMenu: null,
  settingsPane: "display",
  desktopEpoch: 0,
  openSpotlight: () =>
    set({ spotlightOpen: true, controlCenterOpen: false, openMenu: null }),
  closeSpotlight: () => set({ spotlightOpen: false }),
  toggleSpotlight: () =>
    set((state) => ({
      spotlightOpen: !state.spotlightOpen,
      controlCenterOpen: false,
      openMenu: null,
    })),
  openControlCenter: () =>
    set({ controlCenterOpen: true, spotlightOpen: false, openMenu: null }),
  closeControlCenter: () => set({ controlCenterOpen: false }),
  toggleControlCenter: () =>
    set((state) => ({
      controlCenterOpen: !state.controlCenterOpen,
      spotlightOpen: false,
      openMenu: null,
    })),
  setOpenMenu: (openMenu) => set({ openMenu }),
  setSettingsPane: (settingsPane) => set({ settingsPane }),
  resetDesktopIcons: () =>
    set((state) => ({ desktopEpoch: state.desktopEpoch + 1 })),
}));
