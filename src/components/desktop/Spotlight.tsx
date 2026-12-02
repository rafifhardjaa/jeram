"use client";

import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { DOCK_APPS } from "@/data/apps";
import { PHOTO_LIST } from "@/data/credits";
import { DICTIONARY } from "@/data/dictionary";
import { REGIONS, REGION_FOLDER_LABEL } from "@/data/regions";
import { STORY_BEATS } from "@/data/story";
import { getWindowMeta } from "@/lib/windows";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/useUIStore";
import { useWindowStore } from "@/store/useWindowStore";

interface SpotlightItem {
  id: string;
  title: string;
  subtitle: string;
  group: string;
  keywords: string;
  run: () => void;
}

function SpotlightPanel({ onClose }: { onClose: () => void }) {
  const setSettingsPane = useUIStore((state) => state.setSettingsPane);
  const openWindow = useWindowStore((state) => state.openWindow);
  const openPhoto = useWindowStore((state) => state.openPhoto);
  const visitRegion = useWindowStore((state) => state.visitRegion);
  const setActiveDoc = useWindowStore((state) => state.setActiveDoc);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<SpotlightItem[]>(() => {
    const apps = DOCK_APPS.map((app) => ({
      id: `app-${app.id}`,
      title: app.label,
      subtitle: `Aplikasi · ${getWindowMeta(app.id).title}`,
      group: "Aplikasi",
      keywords: `${app.label} ${app.id} aplikasi app`,
      run: () => openWindow(app.id),
    }));

    const docs: SpotlightItem[] = [
      {
        id: "doc-sejarah",
        title: "Cerita Semarang.txt",
        subtitle: "Dokumen · TextEdit",
        group: "Dokumen",
        keywords: "sejarah semarang textedit dokumen cerita",
        run: () => {
          setActiveDoc("sejarah");
          openWindow("textedit");
        },
      },
      {
        id: "doc-kamus",
        title: "Kamus Semarangan.txt",
        subtitle: "Dokumen · kosakata dan percakapan",
        group: "Dokumen",
        keywords: "kamus semarangan kosakata dialek percakapan",
        run: () => {
          setActiveDoc("kamus");
          openWindow("textedit");
        },
      },
      {
        id: "doc-galeri",
        title: "Lawang Sewu.jpg",
        subtitle: "Berkas foto · Preview",
        group: "Dokumen",
        keywords: "galeri foto preview jpg",
        run: () => openWindow("preview"),
      },
    ];

    const folders = REGIONS.map((region) => ({
      id: `folder-${region.id}`,
      title: REGION_FOLDER_LABEL[region.id],
      subtitle: `Folder · ${region.subtitle}`,
      group: "Folder",
      keywords: `${region.title} ${region.subtitle} ${region.summary} ${region.highlights.join(" ")}`,
      run: () => {
        visitRegion(region.id);
        openWindow("finder");
      },
    }));

    const stories = STORY_BEATS.map((beat, index) => ({
      id: `cerita-${index}`,
      title: beat.title,
      subtitle: `Cerita · ${beat.year}`,
      group: "Cerita",
      keywords: `${beat.title} ${beat.year} ${beat.body}`,
      run: () => {
        setActiveDoc("sejarah");
        openWindow("textedit");
      },
    }));

    const words = DICTIONARY.map((entry) => ({
      id: `kata-${entry.term}`,
      title: entry.term,
      subtitle: `Kamus · ${entry.category}`,
      group: "Kamus",
      keywords: `${entry.term} ${entry.category} ${entry.meaning} ${entry.note ?? ""}`,
      run: () => {
        setActiveDoc("kamus");
        openWindow("textedit");
      },
    }));

    const photos = PHOTO_LIST.map((photo) => ({
      id: `foto-${photo.id}`,
      title: photo.title,
      subtitle: `Foto · ${photo.location}`,
      group: "Foto",
      keywords: `${photo.title} ${photo.location} ${photo.caption} ${photo.photographer}`,
      run: () => {
        openWindow("preview");
        openPhoto(photo.id);
      },
    }));

    const settings: SpotlightItem[] = [
      {
        id: "settings-display",
        title: "Pengaturan Tampilan",
        subtitle: "Aplikasi · tema, wallpaper, kaca, ukuran teks",
        group: "Aplikasi",
        keywords: "tampilan tema wallpaper gelap terang pengaturan display",
        run: () => {
          setSettingsPane("display");
          openWindow("pengaturan");
        },
      },
      {
        id: "settings-about",
        title: "Tentang Semarang OS",
        subtitle: "Aplikasi · informasi proyek dan kredit",
        group: "Aplikasi",
        keywords: "tentang about kredit informasi proyek",
        run: () => {
          setSettingsPane("about");
          openWindow("pengaturan");
        },
      },
    ];

    return [
      ...apps,
      ...settings,
      ...folders,
      ...docs,
      ...stories,
      ...words,
      ...photos,
    ];
  }, [
    openPhoto,
    openWindow,
    setActiveDoc,
    setSettingsPane,
    visitRegion,
  ]);

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalized) {
      return items.slice(0, 6);
    }

    return items
      .filter((item) => item.keywords.toLowerCase().includes(normalized))
      .slice(0, 8);
  }, [items, normalized]);

  const highlighted = Math.min(activeIndex, Math.max(results.length - 1, 0));

  function choose(item: SpotlightItem | undefined) {
    if (!item) {
      return;
    }

    item.run();
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/30 px-4 pt-[14vh] backdrop-blur-sm"
      onPointerDown={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Spotlight Semarang OS"
        onPointerDown={(event) => event.stopPropagation()}
        className="glass-panel w-full max-w-xl overflow-hidden rounded-2xl text-ink"
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--ui-glass-border)] px-4 py-3">
          <Search className="size-4 shrink-0 text-umber" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActiveIndex(
                  results.length === 0 ? 0 : (highlighted + 1) % results.length,
                );
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex(
                  results.length === 0
                    ? 0
                    : (highlighted - 1 + results.length) % results.length,
                );
              } else if (event.key === "Enter") {
                event.preventDefault();
                choose(results[highlighted]);
              } else if (event.key === "Escape") {
                event.preventDefault();
                onClose();
              }
            }}
            placeholder="Cari aplikasi, folder, cerita, atau foto"
            aria-label="Cari di Semarang OS"
            autoComplete="off"
            autoFocus
            className="h-7 w-full bg-transparent text-[15px] text-ink placeholder:text-umber focus:outline-none"
          />
          <kbd className="hidden rounded border border-[var(--ui-glass-border)] px-1.5 py-0.5 font-mono text-[9px] text-umber sm:block">
            esc
          </kbd>
        </div>

        {results.length > 0 ? (
          <ul
            role="listbox"
            aria-label="Hasil pencarian"
            className="max-h-[52vh] overflow-y-auto p-1.5"
          >
            {results.map((item, index) => {
              const active = index === highlighted;

              return (
                <li key={item.id} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onPointerEnter={() => setActiveIndex(index)}
                    onClick={() => choose(item)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition",
                      active ? "bg-ink text-paper" : "text-ink hover:bg-ink/8",
                    )}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold">
                        {item.title}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 block truncate text-[11px]",
                          active ? "text-paper/70" : "text-umber",
                        )}
                      >
                        {item.subtitle}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "shrink-0 font-mono text-[9px] tracking-[0.06em]",
                        active ? "text-paper/60" : "text-umber",
                      )}
                    >
                      {item.group}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "size-3.5 shrink-0",
                        active ? "text-paper/70" : "text-umber/60",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="px-4 py-7 text-center">
            <p className="font-display text-base text-ink">
              Tidak ada yang cocok
            </p>
            <p className="mt-1 text-xs text-umber">
              Coba kata lain seperti Kota Lama, lumpia, atau Blenduk.
            </p>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[var(--ui-glass-border)] px-3 py-1.5 font-mono text-[9px] text-umber">
          <span>↑ ↓ pilih · ↵ buka</span>
          <span>Semarang OS · Spotlight</span>
        </div>
      </div>
    </div>
  );
}

export function Spotlight() {
  const open = useUIStore((state) => state.spotlightOpen);
  const close = useUIStore((state) => state.closeSpotlight);

  if (!open) {
    return null;
  }

  return <SpotlightPanel onClose={close} />;
}
