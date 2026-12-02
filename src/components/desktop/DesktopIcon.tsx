"use client";

import Link from "next/link";
import {
  BookOpen,
  Images,
  Info,
  Map,
  ScrollText,
} from "lucide-react";
import { useWindowStore } from "@/store/useWindowStore";
import type { WindowId } from "@/types/culture";

interface DesktopIconProps {
  label: string;
  icon: typeof Images;
  accent: string;
  onClick?: () => void;
  href?: string;
}

function DesktopIconContent({
  label,
  icon: Icon,
  accent,
}: Pick<DesktopIconProps, "label" | "icon" | "accent">) {
  return (
    <>
      <span
        className="grid size-12 place-items-center rounded-xl border border-clay bg-paper shadow-window transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-window-active"
        style={{ color: accent }}
      >
        <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
      </span>
      <span className="max-w-[4.5rem] text-[10px] leading-tight font-semibold text-ink">
        {label}
      </span>
    </>
  );
}

export function DesktopIcon({
  label,
  icon,
  accent,
  onClick,
  href,
}: DesktopIconProps) {
  const className =
    "group flex w-20 flex-col items-center gap-1.5 rounded-xl p-1.5 text-center transition hover:bg-paper/55";

  if (href) {
    return (
      <Link href={href} className={className} aria-label={label}>
        <DesktopIconContent label={label} icon={icon} accent={accent} />
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={className}
      aria-label={label}
    >
      <DesktopIconContent label={label} icon={icon} accent={accent} />
    </button>
  );
}

const SHORTCUTS: Array<{
  id: WindowId;
  label: string;
  icon: typeof Images;
  accent: string;
}> = [
  { id: "cerita", label: "Cerita Kota", icon: ScrollText, accent: "#8F3A1F" },
  { id: "galeri", label: "Galeri Foto", icon: Images, accent: "#8F3A1F" },
  { id: "peta", label: "Peta Kota", icon: Map, accent: "#2F5543" },
  { id: "kamus", label: "Kamus Semarang", icon: BookOpen, accent: "#245558" },
];

export function DesktopIcons() {
  const toggleWindow = useWindowStore((state) => state.toggleWindow);

  return (
    <aside
      className="absolute top-24 left-3 z-10 hidden flex-col items-center gap-2 md:flex"
      aria-label="Pintasan meja kerja"
    >
      <p className="mb-1 font-mono text-[8px] tracking-[0.18em] text-umber uppercase">
        Pintasan
      </p>
      {SHORTCUTS.map((shortcut) => (
        <DesktopIcon
          key={shortcut.id}
          label={shortcut.label}
          icon={shortcut.icon}
          accent={shortcut.accent}
          onClick={() => toggleWindow(shortcut.id)}
        />
      ))}
      <span className="my-1 h-px w-10 bg-clay" aria-hidden="true" />
      <DesktopIcon
        label="Privasi & Kredit"
        icon={Info}
        accent="#5E5044"
        href="/privacy-policy"
      />
    </aside>
  );
}
