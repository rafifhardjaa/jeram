import type { WindowId } from "@/types/culture";
import type { AppIconName } from "@/components/ui/AppIcon";

export interface DockApp {
  id: WindowId;
  label: string;
  icon: AppIconName;
  accent: string;
}

export const DOCK_APPS: DockApp[] = [
  { id: "finder", label: "Finder", icon: "finder", accent: "#2F7BEA" },
  { id: "preview", label: "Preview", icon: "preview", accent: "#4C9AF0" },
  { id: "catatan", label: "Catatan", icon: "notes", accent: "#E5A236" },
  { id: "textedit", label: "TextEdit", icon: "textedit", accent: "#8C8378" },
  { id: "peta", label: "Peta", icon: "maps", accent: "#4B7A63" },
  { id: "pengaturan", label: "Pengaturan", icon: "settings", accent: "#6E6A65" },
];

export const WINDOW_APP_NAME: Record<WindowId, string> = {
  finder: "Finder",
  textedit: "TextEdit",
  preview: "Preview",
  peta: "Peta",
  catatan: "Catatan",
  pengaturan: "Pengaturan",
};
