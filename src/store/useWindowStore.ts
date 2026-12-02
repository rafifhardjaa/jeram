"use client";

import { create } from "zustand";
import { PHOTO_LIST } from "@/data/credits";
import type { WindowId } from "@/types/culture";

const INITIAL_OPEN: WindowId[] = ["cerita", "kota-lama"];

export interface WindowStoreState {
  openWindows: WindowId[];
  minimizedWindows: WindowId[];
  activePhotoId: string | null;
  layoutEpoch: number;
  focusWindow: (id: WindowId) => void;
  toggleWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  restoreWindow: (id: WindowId) => void;
  resetLayout: () => void;
  openPhoto: (id: string) => void;
  closePhoto: () => void;
  stepPhoto: (direction: 1 | -1) => void;
}

export const useWindowStore = create<WindowStoreState>((set, get) => ({
  openWindows: INITIAL_OPEN,
  minimizedWindows: [],
  activePhotoId: null,
  layoutEpoch: 0,

  focusWindow: (id) => {
    const { openWindows, minimizedWindows } = get();

    set({
      openWindows: [...openWindows.filter((windowId) => windowId !== id), id],
      minimizedWindows: minimizedWindows.filter((windowId) => windowId !== id),
    });
  },

  toggleWindow: (id) => {
    const { openWindows, minimizedWindows, focusWindow, minimizeWindow } = get();

    if (!openWindows.includes(id)) {
      set({ openWindows: [...openWindows, id] });
      return;
    }

    if (minimizedWindows.includes(id)) {
      focusWindow(id);
      return;
    }

    const visibleWindows = openWindows.filter(
      (windowId) => !minimizedWindows.includes(windowId),
    );
    const activeWindow = visibleWindows.at(-1);

    if (activeWindow === id) {
      minimizeWindow(id);
      return;
    }

    focusWindow(id);
  },

  closeWindow: (id) => {
    const { openWindows, minimizedWindows } = get();

    set({
      openWindows: openWindows.filter((windowId) => windowId !== id),
      minimizedWindows: minimizedWindows.filter((windowId) => windowId !== id),
    });
  },

  minimizeWindow: (id) => {
    const { minimizedWindows } = get();

    if (!minimizedWindows.includes(id)) {
      set({ minimizedWindows: [...minimizedWindows, id] });
    }
  },

  restoreWindow: (id) => {
    const { focusWindow } = get();
    focusWindow(id);
  },

  resetLayout: () => {
    set((state) => ({
      openWindows: INITIAL_OPEN,
      minimizedWindows: [],
      activePhotoId: null,
      layoutEpoch: state.layoutEpoch + 1,
    }));
  },

  openPhoto: (id) => {
    set({ activePhotoId: id });
  },

  closePhoto: () => {
    set({ activePhotoId: null });
  },

  stepPhoto: (direction) => {
    const { activePhotoId } = get();

    if (!activePhotoId) {
      return;
    }

    const currentIndex = PHOTO_LIST.findIndex(
      (photo) => photo.id === activePhotoId,
    );

    if (currentIndex === -1) {
      return;
    }

    const nextIndex =
      (currentIndex + direction + PHOTO_LIST.length) % PHOTO_LIST.length;

    set({ activePhotoId: PHOTO_LIST[nextIndex].id });
  },
}));
