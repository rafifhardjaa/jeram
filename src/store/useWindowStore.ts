"use client";

import { create } from "zustand";
import { PHOTO_LIST } from "@/data/credits";
import type { DocumentId, RegionId, WindowId } from "@/types/culture";

const INITIAL_OPEN: WindowId[] = ["finder"];
const INITIAL_REGION: RegionId = "kota-lama";

export interface WindowStoreState {
  openWindows: WindowId[];
  minimizedWindows: WindowId[];
  maximizedWindows: WindowId[];
  activePhotoId: string | null;
  activeRegion: RegionId;
  regionTrail: RegionId[];
  regionIndex: number;
  activeDoc: DocumentId;
  layoutEpoch: number;
  focusWindow: (id: WindowId) => void;
  openWindow: (id: WindowId) => void;
  toggleWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  toggleMaximize: (id: WindowId) => void;
  restoreWindow: (id: WindowId) => void;
  closeAllWindows: () => void;
  resetLayout: () => void;
  visitRegion: (id: RegionId) => void;
  backRegion: () => void;
  forwardRegion: () => void;
  setActiveDoc: (doc: DocumentId) => void;
  openPhoto: (id: string) => void;
  closePhoto: () => void;
  stepPhoto: (direction: 1 | -1) => void;
}

export const useWindowStore = create<WindowStoreState>((set, get) => ({
  openWindows: INITIAL_OPEN,
  minimizedWindows: [],
  maximizedWindows: [],
  activePhotoId: null,
  activeRegion: INITIAL_REGION,
  regionTrail: [INITIAL_REGION],
  regionIndex: 0,
  activeDoc: "sejarah",
  layoutEpoch: 0,

  focusWindow: (id) => {
    const { openWindows, minimizedWindows } = get();

    set({
      openWindows: [...openWindows.filter((windowId) => windowId !== id), id],
      minimizedWindows: minimizedWindows.filter((windowId) => windowId !== id),
    });
  },

  openWindow: (id) => {
    const { openWindows, minimizedWindows } = get();

    if (!openWindows.includes(id)) {
      set({
        openWindows: [...openWindows, id],
        minimizedWindows: minimizedWindows.filter((windowId) => windowId !== id),
      });
      return;
    }

    get().focusWindow(id);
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
    const { openWindows, minimizedWindows, maximizedWindows } = get();

    set({
      openWindows: openWindows.filter((windowId) => windowId !== id),
      minimizedWindows: minimizedWindows.filter((windowId) => windowId !== id),
      maximizedWindows: maximizedWindows.filter((windowId) => windowId !== id),
    });
  },

  minimizeWindow: (id) => {
    const { minimizedWindows } = get();

    if (!minimizedWindows.includes(id)) {
      set({ minimizedWindows: [...minimizedWindows, id] });
    }
  },

  toggleMaximize: (id) => {
    const { maximizedWindows } = get();
    const maximized = !maximizedWindows.includes(id);

    set({
      maximizedWindows: maximized
        ? [...maximizedWindows, id]
        : maximizedWindows.filter((windowId) => windowId !== id),
    });

    if (maximized) {
      get().focusWindow(id);
    }
  },

  restoreWindow: (id) => {
    get().focusWindow(id);
  },

  closeAllWindows: () => {
    set({
      openWindows: [],
      minimizedWindows: [],
      maximizedWindows: [],
      activePhotoId: null,
    });
  },

  resetLayout: () => {
    set((state) => ({
      openWindows: INITIAL_OPEN,
      minimizedWindows: [],
      maximizedWindows: [],
      activePhotoId: null,
      activeRegion: INITIAL_REGION,
      regionTrail: [INITIAL_REGION],
      regionIndex: 0,
      layoutEpoch: state.layoutEpoch + 1,
    }));
  },

  visitRegion: (id) => {
    const { activeRegion, regionTrail, regionIndex } = get();

    if (id === activeRegion) {
      return;
    }

    const trail = [...regionTrail.slice(0, regionIndex + 1), id];

    set({
      activeRegion: id,
      regionTrail: trail,
      regionIndex: trail.length - 1,
    });
  },

  backRegion: () => {
    const { regionTrail, regionIndex } = get();

    if (regionIndex === 0) {
      return;
    }

    set({
      regionIndex: regionIndex - 1,
      activeRegion: regionTrail[regionIndex - 1],
    });
  },

  forwardRegion: () => {
    const { regionTrail, regionIndex } = get();

    if (regionIndex >= regionTrail.length - 1) {
      return;
    }

    set({
      regionIndex: regionIndex + 1,
      activeRegion: regionTrail[regionIndex + 1],
    });
  },

  setActiveDoc: (activeDoc) => set({ activeDoc }),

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
