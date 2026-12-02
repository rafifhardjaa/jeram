import type { AppIconName } from "@/components/ui/AppIcon";
import type { WindowId } from "@/types/culture";

export interface WindowMeta {
  id: WindowId;
  title: string;
  app: string;
  icon: AppIconName;
  position: { x: number; y: number };
  sizeClass: string;
}

const W = "max-w-[calc(100vw-14rem)]";
const H = "max-h-[calc(100vh-8rem)]";

export const WINDOW_META: Record<WindowId, WindowMeta> = {
  finder: {
    id: "finder",
    title: "Jelajah Semarang",
    app: "Finder",
    icon: "folder",
    position: { x: 0.028, y: 0.032 },
    sizeClass: `w-[min(860px,62vw)] max-w-[calc(100vw-6rem)] h-[min(580px,76vh)] max-h-[calc(100vh-10rem)]`,
  },
  textedit: {
    id: "textedit",
    title: "TextEdit",
    app: "TextEdit",
    icon: "textedit",
    position: { x: 0.3, y: 0.1 },
    sizeClass: `w-[46rem] ${W} h-[38rem] ${H}`,
  },
  preview: {
    id: "preview",
    title: "Lawang Sewu.jpg",
    app: "Preview",
    icon: "preview",
    position: { x: 0.18, y: 0.075 },
    sizeClass: `w-[58rem] ${W} h-[41rem] max-h-[calc(100vh-7.5rem)]`,
  },
  peta: {
    id: "peta",
    title: "Peta Kota Semarang",
    app: "Peta",
    icon: "maps",
    position: { x: 0.25, y: 0.12 },
    sizeClass: `w-[50rem] ${W} h-[38rem] ${H}`,
  },
  catatan: {
    id: "catatan",
    title: "Catatan",
    app: "Catatan",
    icon: "notes",
    position: { x: 0.23, y: 0.105 },
    sizeClass: `w-[52rem] ${W} h-[38rem] ${H}`,
  },
  pengaturan: {
    id: "pengaturan",
    title: "Pengaturan",
    app: "Pengaturan",
    icon: "settings",
    position: { x: 0.2, y: 0.08 },
    sizeClass: `w-[54rem] ${W} h-[40rem] max-h-[calc(100vh-7.5rem)]`,
  },
};

export function getWindowMeta(id: WindowId): WindowMeta {
  return WINDOW_META[id];
}
