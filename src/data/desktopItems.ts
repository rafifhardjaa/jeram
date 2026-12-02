import type { AppIconName } from "@/components/ui/AppIcon";
import type { DocumentId, RegionId, WindowId } from "@/types/culture";

export interface DesktopItem {
  id: string;
  label: string;
  icon: AppIconName;
  hint: string;
  region?: RegionId;
  document?: DocumentId;
  target?: WindowId;
}

export const DESKTOP_ITEMS: DesktopItem[] = [
  {
    id: "kota-lama",
    label: "Kota Lama",
    icon: "folder",
    hint: "Folder Kota Lama",
    region: "kota-lama",
  },
  {
    id: "pecinan",
    label: "Pecinan & Semawis",
    icon: "folder",
    hint: "Folder Pecinan",
    region: "pecinan",
  },
  {
    id: "kauman",
    label: "Kauman & Dugderan",
    icon: "folder",
    hint: "Folder Kauman",
    region: "kauman",
  },
  {
    id: "warak",
    label: "Warak Ngendog",
    icon: "folder",
    hint: "Folder Warak Ngendog",
    region: "warak",
  },
  {
    id: "sejarah",
    label: "Cerita Semarang.txt",
    icon: "file",
    hint: "Dokumen teks sejarah",
    document: "sejarah",
  },
  {
    id: "kamus",
    label: "Kamus Semarangan.txt",
    icon: "file",
    hint: "Dokumen teks kamus",
    document: "kamus",
  },
  {
    id: "galeri",
    label: "Lawang Sewu.jpg",
    icon: "photo",
    hint: "Berkas foto",
    target: "preview",
  },
  {
    id: "catatan",
    label: "Catatan",
    icon: "notes",
    hint: "Aplikasi catatan",
    target: "catatan",
  },
  {
    id: "pengaturan",
    label: "Pengaturan",
    icon: "settings",
    hint: "Aplikasi pengaturan",
    target: "pengaturan",
  },
];
