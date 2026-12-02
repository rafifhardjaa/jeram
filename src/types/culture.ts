export type RegionId = "kota-lama" | "pecinan" | "kauman" | "warak";

export type WindowId =
  | "finder"
  | "textedit"
  | "preview"
  | "catatan"
  | "pengaturan"
  | "peta";

export type DocumentId = "sejarah" | "kamus";

export type PhotoAspect = "landscape" | "portrait" | "square";

export type DictionaryCategory =
  | "Kawasan"
  | "Tradisi"
  | "Kuliner"
  | "Arsitektur"
  | "Bahasa";

export interface UnsplashPhotoAsset {
  id: string;
  url: string;
  width: number;
  height: number;
  aspectRatio: PhotoAspect;
  alt: string;
  title: string;
  caption: string;
  location: string;
  photographer: string;
  photographerUrl: string;
  photoUrl: string;
  region: RegionId;
}

export interface RegionLayer {
  id: RegionId;
  number: "01" | "02" | "03" | "04";
  title: string;
  shortTitle: string;
  subtitle: string;
  era: string;
  accentColor: string;
  accentInk: string;
  accentSoft: string;
  badgeBg: string;
  summary: string;
  storyParagraphs: string[];
  highlights: string[];
  mapQuery: string;
  photos: UnsplashPhotoAsset[];
  defaultPosition: {
    x: number;
    y: number;
  };
}

export interface DictionaryEntry {
  term: string;
  category: DictionaryCategory;
  meaning: string;
  note?: string;
}

export interface WarakPart {
  id: "kepala" | "badan" | "kaki" | "endog";
  label: string;
  origin: string;
  description: string;
  detail: string;
  color: string;
  inkColor: string;
  accent: string;
}
