import { REGION_MAP } from "@/data/regions";
import type { RegionId, WindowId } from "@/types/culture";

export interface WindowMeta {
  id: WindowId;
  title: string;
  kicker: string;
  badge: string;
  accentColor: string;
  accentInk: string;
  accentSoft: string;
  position: { x: number; y: number };
  sizeClass: string;
}

const UTILITY_META: Record<
  Exclude<WindowId, RegionId>,
  Omit<WindowMeta, "id">
> = {
  cerita: {
    title: "Cerita Kota",
    kicker: "Garis waktu",
    badge: "C",
    accentColor: "#8F3A1F",
    accentInk: "#8F3A1F",
    accentSoft: "#F3E4D8",
    position: { x: 0.17, y: 0.13 },
    sizeClass:
      "w-[min(40rem,calc(100vw-13rem))] h-[min(36rem,calc(100vh-10rem))]",
  },
  galeri: {
    title: "Galeri Foto",
    kicker: "Arsip visual",
    badge: "G",
    accentColor: "#D96B43",
    accentInk: "#8F3A1F",
    accentSoft: "#F7E3D9",
    position: { x: 0.19, y: 0.16 },
    sizeClass:
      "w-[min(52rem,calc(100vw-13rem))] h-[min(38rem,calc(100vh-9rem))]",
  },
  peta: {
    title: "Peta Kota",
    kicker: "Peta Google",
    badge: "P",
    accentColor: "#4B7A63",
    accentInk: "#2F5543",
    accentSoft: "#E1EBE2",
    position: { x: 0.23, y: 0.18 },
    sizeClass:
      "w-[min(46rem,calc(100vw-13rem))] h-[min(35rem,calc(100vh-10rem))]",
  },
  kamus: {
    title: "Kamus Semarang",
    kicker: "Kosakata lokal",
    badge: "K",
    accentColor: "#3D8387",
    accentInk: "#245558",
    accentSoft: "#DDEDED",
    position: { x: 0.29, y: 0.2 },
    sizeClass:
      "w-[min(42rem,calc(100vw-13rem))] h-[min(35rem,calc(100vh-10rem))]",
  },
};

export const WINDOW_META: Record<WindowId, WindowMeta> = {
  "kota-lama": {
    id: "kota-lama",
    title: REGION_MAP["kota-lama"].title,
    kicker: `Lapisan ${REGION_MAP["kota-lama"].number}`,
    badge: REGION_MAP["kota-lama"].number,
    accentColor: REGION_MAP["kota-lama"].accentColor,
    accentInk: REGION_MAP["kota-lama"].accentInk,
    accentSoft: REGION_MAP["kota-lama"].accentSoft,
    position: REGION_MAP["kota-lama"].defaultPosition,
    sizeClass:
      "w-[min(46rem,calc(100vw-13rem))] h-[min(35rem,calc(100vh-10rem))]",
  },
  pecinan: {
    id: "pecinan",
    title: REGION_MAP.pecinan.title,
    kicker: `Lapisan ${REGION_MAP.pecinan.number}`,
    badge: REGION_MAP.pecinan.number,
    accentColor: REGION_MAP.pecinan.accentColor,
    accentInk: REGION_MAP.pecinan.accentInk,
    accentSoft: REGION_MAP.pecinan.accentSoft,
    position: REGION_MAP.pecinan.defaultPosition,
    sizeClass:
      "w-[min(46rem,calc(100vw-13rem))] h-[min(35rem,calc(100vh-10rem))]",
  },
  kauman: {
    id: "kauman",
    title: REGION_MAP.kauman.title,
    kicker: `Lapisan ${REGION_MAP.kauman.number}`,
    badge: REGION_MAP.kauman.number,
    accentColor: REGION_MAP.kauman.accentColor,
    accentInk: REGION_MAP.kauman.accentInk,
    accentSoft: REGION_MAP.kauman.accentSoft,
    position: REGION_MAP.kauman.defaultPosition,
    sizeClass:
      "w-[min(46rem,calc(100vw-13rem))] h-[min(35rem,calc(100vh-10rem))]",
  },
  warak: {
    id: "warak",
    title: REGION_MAP.warak.title,
    kicker: `Lapisan ${REGION_MAP.warak.number}`,
    badge: REGION_MAP.warak.number,
    accentColor: REGION_MAP.warak.accentColor,
    accentInk: REGION_MAP.warak.accentInk,
    accentSoft: REGION_MAP.warak.accentSoft,
    position: REGION_MAP.warak.defaultPosition,
    sizeClass:
      "w-[min(46rem,calc(100vw-13rem))] h-[min(35rem,calc(100vh-10rem))]",
  },
  cerita: { id: "cerita", ...UTILITY_META.cerita },
  galeri: { id: "galeri", ...UTILITY_META.galeri },
  peta: { id: "peta", ...UTILITY_META.peta },
  kamus: { id: "kamus", ...UTILITY_META.kamus },
};

export const DOCK_WINDOWS: WindowId[] = [
  "cerita",
  "kota-lama",
  "pecinan",
  "kauman",
  "warak",
  "galeri",
  "peta",
  "kamus",
];

export function getWindowMeta(id: WindowId): WindowMeta {
  return WINDOW_META[id];
}
