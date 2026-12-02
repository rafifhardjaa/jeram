"use client";

import { ChevronLeft, Moon, Search, Sun, X } from "lucide-react";
import { m } from "motion/react";
import { useState } from "react";
import { FinderWindow } from "@/components/desktop/FinderWindow";
import { GalleryWindow } from "@/components/desktop/GalleryWindow";
import { MapWindow } from "@/components/desktop/MapWindow";
import { NotesWindow } from "@/components/desktop/NotesWindow";
import { SettingsWindow } from "@/components/desktop/SettingsWindow";
import { TextEditWindow } from "@/components/desktop/TextEditWindow";
import { AppIcon, type AppIconName } from "@/components/ui/AppIcon";
import { LiveClock } from "@/components/ui/LiveClock";
import { Wallpaper } from "@/components/ui/Wallpaper";
import { WINDOW_APP_NAME } from "@/data/apps";
import { DESKTOP_ITEMS, type DesktopItem } from "@/data/desktopItems";
import { REGIONS, REGION_FOLDER_LABEL } from "@/data/regions";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import { useWindowStore } from "@/store/useWindowStore";
import type { WindowId } from "@/types/culture";

interface MobileDockApp {
  id: WindowId;
  label: string;
  icon: AppIconName;
}

const MOBILE_DOCK: MobileDockApp[] = [
  { id: "finder", label: "Jelajah", icon: "finder" },
  { id: "preview", label: "Galeri", icon: "preview" },
  { id: "catatan", label: "Catatan", icon: "notes" },
  { id: "pengaturan", label: "Pengaturan", icon: "settings" },
];

const TAB_PILL =
  "inline-flex min-h-8 shrink-0 items-center rounded-full border px-3 text-[10.5px] font-medium transition";

function MobileSheet({
  app,
  onClose,
}: {
  app: WindowId;
  onClose: () => void;
}) {
  const activeRegion = useWindowStore((state) => state.activeRegion);
  const visitRegion = useWindowStore((state) => state.visitRegion);
  const activeDoc = useWindowStore((state) => state.activeDoc);
  const setActiveDoc = useWindowStore((state) => state.setActiveDoc);

  const title =
    app === "finder"
      ? REGION_FOLDER_LABEL[activeRegion]
      : app === "preview"
        ? "Lawang Sewu.jpg"
        : WINDOW_APP_NAME[app];

  return (
    <m.section
      key={app}
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 340, damping: 32 }}
      aria-label={`Aplikasi ${title}`}
      className="fixed inset-x-0 top-8 bottom-0 z-40 flex flex-col overflow-hidden rounded-t-2xl border-t border-[var(--ui-glass-border)] bg-paper shadow-float"
    >
      <header className="glass-titlebar shrink-0 border-b border-[var(--ui-clay)] px-2 pt-1.5 pb-1.5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-9 shrink-0 items-center gap-0.5 rounded-full px-1.5 text-[11px] font-semibold text-ink transition hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Beranda
          </button>
          <h2 className="min-w-0 flex-1 truncate text-center font-display text-[12px] font-bold text-ink">
            {title}
          </h2>
          <span aria-hidden="true" className="w-[68px] shrink-0" />
        </div>

        {app === "finder" ? (
          <div className="mt-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {REGIONS.map((region) => {
              const active = region.id === activeRegion;

              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => visitRegion(region.id)}
                  aria-pressed={active}
                  className={cn(
                    TAB_PILL,
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-clay bg-paper/80 text-umber",
                  )}
                >
                  {REGION_FOLDER_LABEL[region.id]}
                </button>
              );
            })}
          </div>
        ) : null}

        {app === "textedit" ? (
          <div className="mt-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {(
              [
                { id: "sejarah", label: "Cerita Semarang" },
                { id: "kamus", label: "Kamus Semarangan" },
              ] as const
            ).map((doc) => {
              const active = doc.id === activeDoc;

              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setActiveDoc(doc.id)}
                  aria-pressed={active}
                  className={cn(
                    TAB_PILL,
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-clay bg-paper/80 text-umber",
                  )}
                >
                  {doc.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-paper pb-24">
        {app === "finder" ? <FinderWindow /> : null}
        {app === "textedit" ? <TextEditWindow /> : null}
        {app === "preview" ? <GalleryWindow /> : null}
        {app === "peta" ? <MapWindow /> : null}
        {app === "catatan" ? <NotesWindow /> : null}
        {app === "pengaturan" ? <SettingsWindow /> : null}
      </div>
    </m.section>
  );
}

export function MobileShell() {
  const openWindows = useWindowStore((state) => state.openWindows);
  const minimizedWindows = useWindowStore((state) => state.minimizedWindows);
  const openWindow = useWindowStore((state) => state.openWindow);
  const closeAllWindows = useWindowStore((state) => state.closeAllWindows);
  const visitRegion = useWindowStore((state) => state.visitRegion);
  const setActiveDoc = useWindowStore((state) => state.setActiveDoc);
  const openSpotlight = useUIStore((state) => state.openSpotlight);
  const theme = useSettingsStore((state) => state.theme);
  const toggleTheme = useSettingsStore((state) => state.toggleTheme);
  const [showHint, setShowHint] = useState(true);
  const [initialWindows] = useState(openWindows);

  const visibleWindows = openWindows.filter(
    (id) => !minimizedWindows.includes(id),
  );
  const activeApp =
    openWindows === initialWindows
      ? null
      : (visibleWindows.at(-1) ?? null);

  function launch(item: DesktopItem) {
    if (item.region) {
      visitRegion(item.region);
      openWindow("finder");
      return;
    }

    if (item.document) {
      setActiveDoc(item.document);
      openWindow("textedit");
      return;
    }

    if (item.target) {
      openWindow(item.target);
    }
  }

  function closeApp() {
    closeAllWindows();
  }

  return (
    <div className="relative h-dvh overflow-hidden bg-canvas">
      <Wallpaper />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45"
      />

      <header className="glass-bar fixed inset-x-0 top-0 z-50 flex h-8 items-center gap-2 px-3 text-ink">
        <LiveClock className="shrink-0 font-mono text-[10px] font-semibold tabular-nums" />

        <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 truncate rounded-full border border-white/25 bg-black/35 px-2.5 py-0.5 text-[9px] font-semibold whitespace-nowrap text-white backdrop-blur-md [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">
          Semarang OS
        </span>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={openSpotlight}
            aria-label="Buka Spotlight"
            className="grid size-7 place-items-center rounded-full bg-black/40 text-white transition hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Search className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Aktifkan mode gelap"
                : "Aktifkan mode terang"
            }
            className="grid size-7 place-items-center rounded-full bg-black/40 text-white transition hover:bg-black/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {theme === "light" ? (
              <Moon className="size-3.5" aria-hidden="true" />
            ) : (
              <Sun className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <div className="relative z-10 flex h-dvh flex-col overflow-y-auto pt-8 pb-28">
        {showHint ? (
          <div className="mx-4 mt-3 flex items-start gap-2 rounded-xl border border-white/25 bg-black/35 px-3 py-2 backdrop-blur-md">
            <p className="flex-1 text-[10.5px] leading-4 text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">
              Optimal di layar Desktop untuk multi-jendela &amp; pintasan
              keyboard.
            </p>
            <button
              type="button"
              onClick={() => setShowHint(false)}
              aria-label="Tutup saran desktop"
              className="-mt-0.5 -mr-1 grid size-7 shrink-0 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <ul className="m-auto grid w-full max-w-md grid-cols-3 gap-x-4 gap-y-6 px-6 pt-6 pb-4">
          {DESKTOP_ITEMS.map((item) => (
            <li key={item.id} className="min-w-0">
              <button
                type="button"
                onClick={() => launch(item)}
                aria-label={`Buka ${item.hint} (${item.label})`}
                className="group flex min-h-[92px] w-full flex-col items-center gap-1.5 rounded-2xl p-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.97]"
              >
                <AppIcon
                  name={item.icon}
                  className="size-14 transition group-active:scale-95"
                />
                <span className="line-clamp-2 max-w-[96px] text-center text-[10.5px] leading-snug font-medium break-words text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.85)]">
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <nav
        aria-label="Dock aplikasi mobile"
        className="glass-panel fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-2xl p-1.5"
      >
        {MOBILE_DOCK.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => openWindow(app.id)}
            aria-label={`Buka ${app.label}`}
            className={cn(
              "flex min-h-[48px] min-w-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1 text-[9px] leading-none font-semibold text-ink transition hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:bg-ink/15",
              activeApp === app.id && "bg-ink/10",
            )}
          >
            <AppIcon name={app.icon} className="size-7" />
            <span>{app.label}</span>
          </button>
        ))}
      </nav>

      {activeApp ? (
        <MobileSheet app={activeApp} onClose={closeApp} />
      ) : null}
    </div>
  );
}
