# Codebase Conventions, Types & Core Contracts (`CODEBASE.md`)

### 1. Konfigurasi Wajib Next.js (`next.config.ts`)
Pastikan domain CDN Unsplash terdaftar agar `next/image` dapat melakukan optimasi otomatis:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
```

### 2. Kontrak Tipe Data Utama (`src/types/culture.ts`)
Seluruh data kawasan, jendela OS, dan aset foto Unsplash harus mematuhi skema tipe berikut:

```ts
export type RegionId = "kota-lama" | "pecinan" | "kauman" | "warak";

export interface UnsplashPhotoAsset {
  id: string;
  url: string; // Format: https://images.unsplash.com/photo-...?auto=format&fit=crop&w=1200&q=80
  alt: string;
  title: string;
  caption: string;
  location: string;
  photographer: string;
  photographerUrl: string;
  aspectRatio: "landscape" | "portrait" | "square";
}

export interface RegionLayer {
  id: RegionId;
  number: "01" | "02" | "03" | "04";
  title: string;
  subtitle: string;
  era: string;
  accentColor: string;
  badgeBg: string;
  summary: string;
  storyParagraphs: string[];
  highlights: string[];
  photos: UnsplashPhotoAsset[];
  defaultPosition: {
    x: number;
    y: number;
  };
}
```

### 3. Kontrak State Tumpukan Jendela (`src/store/useWindowStore.ts`)
Logika inti efek "menumpuk" dikendalikan melalui antrean array berurutan:

```ts
import { RegionId } from "@/types/culture";

export interface WindowState {
  openWindows: RegionId[];     // Urutan dari bawah ke atas; elemen terakhir = paling depan
  minimizedWindows: RegionId[];
  activePhotoId: string | null;
  focusWindow: (id: RegionId) => void;
  toggleWindow: (id: RegionId) => void;
  closeWindow: (id: RegionId) => void;
  minimizeWindow: (id: RegionId) => void;
  resetLayout: () => void;
}
```

### 4. Konvensi Penamaan & Pemisahan Tanggung Jawab
- **Folder `src/data/`:** Hanya berisi data murni (array/objek TypeScript), dilarang mengimpor komponen React atau hook di dalamnya.
- **Folder `src/components/desktop/`:** Khusus komponen interaktif layar besar (`>= 768px`) yang menggunakan `motion.div` dengan `drag` dan perhitungan `z-index` dinamis.
- **Folder `src/components/mobile/`:** Khusus tata letak responsif layar kecil (`< 768px`) tanpa gestur `drag` bebas agar tidak mengganggu *native vertical scroll* pengguna ponsel.
- **Folder `src/components/widgets/`:** Komponen mandiri yang dapat dirender baik di dalam `CultureWindow` (desktop) maupun di dalam app sheet `MobileShell` (mobile).
