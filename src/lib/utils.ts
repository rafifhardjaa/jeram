import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { PHOTO_LIST } from "@/data/credits";
import type { RegionId, UnsplashPhotoAsset } from "@/types/culture";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

const WIB_TIME = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const WIB_DATE = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

const WIB_MENU = new Intl.DateTimeFormat("id-ID", {
  timeZone: "Asia/Jakarta",
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function formatWibTime(date: Date): string {
  return WIB_TIME.format(date).replaceAll(":", ".");
}

export function formatWibMenu(date: Date): string {
  return `${WIB_MENU.format(date).replace(",", "")} WIB`;
}

export function formatWibDate(date: Date): string {
  return WIB_DATE.format(date);
}

export function getPhotoById(id: string | null): UnsplashPhotoAsset | undefined {
  if (!id) {
    return undefined;
  }

  return PHOTO_LIST.find((photo) => photo.id === id);
}

export function getPhotoIndex(id: string | null): number {
  if (!id) {
    return -1;
  }

  return PHOTO_LIST.findIndex((photo) => photo.id === id);
}

export function getRegionPhotoCount(regionId: RegionId): number {
  return PHOTO_LIST.filter((photo) => photo.region === regionId).length;
}
