"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ThemeMode = "light" | "dark";
export type WallpaperId =
  | "lawang-sewu"
  | "kota-lama"
  | "sam-poo-kong"
  | "siluet";

interface SettingsState {
  theme: ThemeMode;
  wallpaper: WallpaperId;
  blur: number;
  textScale: number;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setWallpaper: (wallpaper: WallpaperId) => void;
  setBlur: (blur: number) => void;
  setTextScale: (scale: number) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: "light",
      wallpaper: "lawang-sewu",
      blur: 24,
      textScale: 1,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),
      setWallpaper: (wallpaper) => set({ wallpaper }),
      setBlur: (blur) => set({ blur }),
      setTextScale: (textScale) => set({ textScale }),
    }),
    { name: "semarang-settings", version: 1 },
  ),
);
