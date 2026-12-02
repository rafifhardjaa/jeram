"use client";

import { Check, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { MenuClock } from "@/components/ui/LiveClock";
import { WINDOW_APP_NAME } from "@/data/apps";
import { getWindowMeta } from "@/lib/windows";
import { cn } from "@/lib/utils";
import { useNotesStore } from "@/store/useNotesStore";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import { useWindowStore } from "@/store/useWindowStore";

interface MenuEntry {
  label: string;
  shortcut?: string;
  checked?: boolean;
  onSelect: () => void;
}

interface MenuDefinition {
  id: string;
  label: string;
  entries: MenuEntry[];
}

const MENU_BUTTON =
  "flex h-6 items-center rounded px-2 text-[11px] transition hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink";

export function MenuBar() {
  const openWindows = useWindowStore((state) => state.openWindows);
  const minimizedWindows = useWindowStore((state) => state.minimizedWindows);
  const openWindow = useWindowStore((state) => state.openWindow);
  const closeAllWindows = useWindowStore((state) => state.closeAllWindows);
  const resetLayout = useWindowStore((state) => state.resetLayout);
  const focusWindow = useWindowStore((state) => state.focusWindow);
  const minimizeWindow = useWindowStore((state) => state.minimizeWindow);
  const addNote = useNotesStore((state) => state.addNote);
  const openSpotlight = useUIStore((state) => state.openSpotlight);
  const toggleControlCenter = useUIStore(
    (state) => state.toggleControlCenter,
  );
  const setSettingsPane = useUIStore((state) => state.setSettingsPane);
  const resetDesktopIcons = useUIStore((state) => state.resetDesktopIcons);
  const openMenu = useUIStore((state) => state.openMenu);
  const setOpenMenu = useUIStore((state) => state.setOpenMenu);
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);

  const barRef = useRef<HTMLElement>(null);
  const router = useRouter();

  const visibleWindows = openWindows.filter(
    (id) => !minimizedWindows.includes(id),
  );
  const activeWindow = visibleWindows.at(-1) ?? null;
  const activeApp = activeWindow ? WINDOW_APP_NAME[activeWindow] : "Finder";

  function run(action: () => void) {
    action();
    setOpenMenu(null);
  }

  function openSettings() {
    setSettingsPane("display");
    openWindow("pengaturan");
  }

  const menus: MenuDefinition[] = [
    {
      id: "file",
      label: "File",
      entries: [
        {
          label: "Catatan Baru",
          shortcut: "⌘N",
          onSelect: () => {
            addNote();
            openWindow("catatan");
          },
        },
        {
          label: "Rapikan Ikon Desktop",
          onSelect: resetDesktopIcons,
        },
        {
          label: "Tutup Semua Jendela",
          shortcut: "⌥⌘W",
          onSelect: closeAllWindows,
        },
        {
          label: "Pengaturan Tampilan…",
          shortcut: "⌘,",
          onSelect: openSettings,
        },
      ],
    },
    {
      id: "edit",
      label: "Edit",
      entries: [
        {
          label: "Cari dengan Spotlight",
          shortcut: "⌘Space",
          onSelect: openSpotlight,
        },
        {
          label: "Salin Koordinat",
          onSelect: () => {
            void navigator.clipboard?.writeText("06°58'S 110°25'E");
          },
        },
      ],
    },
    {
      id: "view",
      label: "Tampilan",
      entries: [
        {
          label: "Mode Terang",
          checked: theme === "light",
          onSelect: () => setTheme("light"),
        },
        {
          label: "Mode Gelap",
          checked: theme === "dark",
          onSelect: () => setTheme("dark"),
        },
        { label: "Ganti Wallpaper…", onSelect: openSettings },
      ],
    },
    {
      id: "window",
      label: "Jendela",
      entries: [
        {
          label: "Atur Ulang Jendela",
          onSelect: resetLayout,
        },
        {
          label: "Minimalkan Jendela Teratas",
          onSelect: () => {
            if (activeWindow) {
              minimizeWindow(activeWindow);
            }
          },
        },
        ...visibleWindows.map((id) => ({
          label: getWindowMeta(id).title,
          checked: id === activeWindow,
          onSelect: () => focusWindow(id),
        })),
      ],
    },
    {
      id: "help",
      label: "Bantuan",
      entries: [
        {
          label: "Pintasan Keyboard",
          onSelect: () => {
            setSettingsPane("about");
            openWindow("pengaturan");
          },
        },
        {
          label: "Tentang Semarang OS",
          onSelect: () => {
            setSettingsPane("about");
            openWindow("pengaturan");
          },
        },
        {
          label: "Kebijakan Privasi",
          onSelect: () => router.push("/privacy-policy"),
        },
      ],
    },
  ];

  useEffect(() => {
    if (!openMenu) {
      return;
    }

    function onPointerDown(event: PointerEvent) {
      if (!barRef.current?.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);

    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openMenu, setOpenMenu]);

  return (
    <>
      <header
        ref={barRef}
        aria-label="Menu bar Semarang OS"
        className="glass-bar absolute inset-x-0 top-0 z-50 flex h-7 items-center gap-1 px-2 text-ink"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 rounded px-1 py-0.5 transition hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink"
          aria-label="Semarang OS"
        >
          <BrandMark className="size-4 rounded-[5px] shadow-none" />
        </Link>

        <span className="shrink-0 truncate px-0.5 text-[12px] font-bold">
          {activeApp}
        </span>

        <nav aria-label="Menu sistem" className="flex items-center">
          {menus.map((menu) => {
            const expanded = openMenu === menu.id;

            return (
              <div key={menu.id} className="relative">
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-haspopup="menu"
                  onClick={() => setOpenMenu(expanded ? null : menu.id)}
                  onPointerEnter={() => {
                    if (openMenu) {
                      setOpenMenu(menu.id);
                    }
                  }}
                  className={cn(MENU_BUTTON, expanded && "bg-ink/15")}
                >
                  {menu.label}
                </button>

                {expanded ? (
                  <div
                    role="menu"
                    aria-label={menu.label}
                    className="glass-panel absolute top-[calc(100%+4px)] left-0 min-w-56 rounded-lg p-1 text-ink"
                  >
                    {menu.entries.map((entry, index) => (
                      <button
                        key={`${menu.id}-${entry.label}-${index}`}
                        type="button"
                        role="menuitem"
                        onClick={() => run(entry.onSelect)}
                        className="flex min-h-7 w-full items-center gap-2 rounded-md px-2 text-left text-[11px] transition hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper focus-visible:outline-none"
                      >
                        <span className="grid size-3 shrink-0 place-items-center">
                          {entry.checked ? (
                            <Check className="size-3" aria-hidden="true" />
                          ) : null}
                        </span>
                        <span className="flex-1 truncate">{entry.label}</span>
                        {entry.shortcut ? (
                          <span className="font-mono text-[9px] opacity-60">
                            {entry.shortcut}
                          </span>
                        ) : null}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={openSpotlight}
            aria-label="Buka Spotlight"
            title="Spotlight (⌘Space)"
            className="grid size-6 place-items-center rounded transition hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink"
          >
            <Search className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleControlCenter}
            aria-label="Buka Pusat Kontrol"
            title="Pusat Kontrol"
            className="grid size-6 place-items-center rounded transition hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink"
          >
            <SlidersHorizontal className="size-3.5" aria-hidden="true" />
          </button>
          <span className="hidden px-1 font-mono text-[9px] tracking-[0.02em] text-umber xl:inline">
            06°58&apos;S 110°25&apos;E
          </span>
          <MenuClock className="px-1 font-mono text-[10px] tracking-[0.01em] tabular-nums" />
        </div>
      </header>

    </>
  );
}
