import { PHOTOS } from "@/data/credits";
import type { WallpaperId } from "@/store/useSettingsStore";

export interface WallpaperOption {
  id: WallpaperId;
  label: string;
  url: string | null;
}

export const WALLPAPERS: WallpaperOption[] = [
  { id: "lawang-sewu", label: "Lawang Sewu", url: PHOTOS.lawangSewu.url },
  { id: "kota-lama", label: "Kota Lama", url: PHOTOS.kotaLamaStreet.url },
  { id: "sam-poo-kong", label: "Sam Poo Kong", url: PHOTOS.spkRoof.url },
  { id: "siluet", label: "Siluet Senja", url: null },
];

export function getWallpaper(id: WallpaperId): WallpaperOption {
  return WALLPAPERS.find((item) => item.id === id) ?? WALLPAPERS[0];
}
