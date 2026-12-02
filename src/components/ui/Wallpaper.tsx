"use client";

import { useSettingsStore } from "@/store/useSettingsStore";
import { getWallpaper } from "@/data/wallpapers";

const PHOTO_SCRIM =
  "linear-gradient(to bottom, rgb(12 10 9 / 0.5) 0%, rgb(12 10 9 / 0.14) 34%, rgb(12 10 9 / 0.58) 100%)";

const SILHOUETTE =
  "linear-gradient(to bottom, #2C3E52 0%, #6B6A78 32%, #C98D5F 62%, #8C5A3C 78%, #2B211A 100%), radial-gradient(120% 60% at 20% 100%, #241A14 0 55%, transparent 56%), radial-gradient(100% 48% at 82% 100%, #31231B 0 55%, transparent 56%)";

export function Wallpaper() {
  const wallpaperId = useSettingsStore((state) => state.wallpaper);
  const wallpaper = getWallpaper(wallpaperId);

  return (
    <div
      className="app-wallpaper pointer-events-none absolute inset-0 z-0 bg-cover bg-center"
      aria-hidden="true"
      style={{
        backgroundImage: wallpaper.url
          ? `${PHOTO_SCRIM}, url("${wallpaper.url}")`
          : SILHOUETTE,
      }}
    />
  );
}
