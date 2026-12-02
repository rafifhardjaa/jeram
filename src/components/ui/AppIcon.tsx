import Image from "next/image";
import {
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Map,
  Settings,
  StickyNote,
} from "lucide-react";
import { useId } from "react";
import { PHOTOS } from "@/data/credits";
import { cn } from "@/lib/utils";

export type AppIconName =
  | "finder"
  | "preview"
  | "notes"
  | "textedit"
  | "settings"
  | "maps"
  | "folder"
  | "file"
  | "photo";

interface AppIconProps {
  name: AppIconName;
  className?: string;
  thumb?: boolean;
}

const APP_STYLES: Record<
  Exclude<AppIconName, "folder" | "file" | "photo">,
  { background: string; glyph: string; light?: boolean }
> = {
  finder: {
    background: "linear-gradient(160deg, #63C2FF 0%, #2F7BEA 55%, #1652B8 100%)",
    glyph: "text-white",
  },
  preview: {
    background: "linear-gradient(160deg, #B7DBFF 0%, #6AA9F5 48%, #2F7BEA 100%)",
    glyph: "text-white",
  },
  notes: {
    background: "linear-gradient(160deg, #FFE18A 0%, #F5B71E 52%, #D08B05 100%)",
    glyph: "text-white",
  },
  textedit: {
    background: "linear-gradient(160deg, #FFFFFF 0%, #F4EDE4 55%, #D8CCBC 100%)",
    glyph: "text-[#4A4038]",
    light: true,
  },
  settings: {
    background: "linear-gradient(160deg, #C9C5BF 0%, #8B8580 45%, #56514C 100%)",
    glyph: "text-white",
  },
  maps: {
    background: "linear-gradient(160deg, #9BD7B4 0%, #4B9E7B 45%, #2F6FA8 100%)",
    glyph: "text-white",
  },
};

const APP_GLYPHS = {
  finder: FolderOpen,
  preview: ImageIcon,
  notes: StickyNote,
  textedit: FileText,
  settings: Settings,
  maps: Map,
} as const;

function Squircle({
  name,
  className,
}: {
  name: Exclude<AppIconName, "folder" | "file" | "photo">;
  className?: string;
}) {
  const style = APP_STYLES[name];
  const Glyph = APP_GLYPHS[name];

  return (
    <span
      className={cn(
        "icon-shadow relative grid size-full place-items-center overflow-hidden rounded-[24%] border",
        style.light ? "border-black/10" : "border-white/25",
        className,
      )}
      style={{ backgroundImage: style.background }}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/45 to-transparent" />
      <Glyph
        className={cn("relative size-[54%]", style.glyph)}
        strokeWidth={1.7}
        aria-hidden="true"
      />
    </span>
  );
}

function FolderGlyph({ className }: { className?: string }) {
  const uid = useId().replaceAll(":", "");

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("icon-shadow size-full", className)}
      onDragStart={(event) => event.preventDefault()}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`folder-${uid}`} x1="10" y1="18" x2="56" y2="56">
          <stop offset="0" stopColor="#8CCBFF" />
          <stop offset="0.5" stopColor="#4C9BEE" />
          <stop offset="1" stopColor="#1E6BC4" />
        </linearGradient>
      </defs>
      <path
        d="M6 18a5 5 0 0 1 5-5h13.5l4.6 5H53a5 5 0 0 1 5 5v25a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z"
        fill="#1B5FAE"
      />
      <path
        d="M6 24a5 5 0 0 1 5-5h42a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z"
        fill={`url(#folder-${uid})`}
      />
      <path
        d="M11 23h42a1.5 1.5 0 0 1 0 3H11a1.5 1.5 0 0 1 0-3z"
        fill="#FFFFFF"
        opacity="0.35"
      />
    </svg>
  );
}

function FileGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 64"
      className={cn("icon-shadow size-full", className)}
      onDragStart={(event) => event.preventDefault()}
      aria-hidden="true"
    >
      <path
        d="M8 5a3 3 0 0 1 3-3h25l12 12v45a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z"
        fill="#FFFDF9"
        stroke="#D8CBB9"
        strokeWidth="1"
      />
      <path d="M36 2l12 12H39a3 3 0 0 1-3-3z" fill="#EFE6D8" />
      <path
        d="M17 24h22M17 31h22M17 38h16M17 45h20"
        stroke="#B7A48C"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhotoGlyph({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "icon-shadow relative block size-full overflow-hidden rounded-[8%] border-4 border-white bg-white",
        className,
      )}
      aria-hidden="true"
    >
      <Image
        src={PHOTOS.lawangSewu.url}
        alt=""
        fill
        sizes="96px"
        draggable={false}
        className="object-cover"
      />
    </span>
  );
}

export function AppIcon({ name, className }: AppIconProps) {
  if (name === "folder") {
    return <FolderGlyph className={className} />;
  }

  if (name === "file") {
    return <FileGlyph className={className} />;
  }

  if (name === "photo") {
    return <PhotoGlyph className={className} />;
  }

  return <Squircle name={name} className={className} />;
}
