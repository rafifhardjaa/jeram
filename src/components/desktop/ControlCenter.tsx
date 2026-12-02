"use client";

import { Moon, SlidersHorizontal, Sun } from "lucide-react";
import { AppIcon } from "@/components/ui/AppIcon";
import { WALLPAPERS } from "@/data/wallpapers";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore } from "@/store/useUIStore";
import { useWindowStore } from "@/store/useWindowStore";

export function ControlCenter() {
  const open = useUIStore((state) => state.controlCenterOpen);
  const close = useUIStore((state) => state.closeControlCenter);
  const setSettingsPane = useUIStore((state) => state.setSettingsPane);
  const openWindow = useWindowStore((state) => state.openWindow);
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const blur = useSettingsStore((state) => state.blur);
  const setBlur = useSettingsStore((state) => state.setBlur);
  const wallpaper = useSettingsStore((state) => state.wallpaper);
  const setWallpaper = useSettingsStore((state) => state.setWallpaper);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[60]"
      onPointerDown={close}
      role="presentation"
    >
      <section
        role="dialog"
        aria-label="Pusat kontrol"
        onPointerDown={(event) => event.stopPropagation()}
        className="glass-panel absolute top-8 right-2 w-72 rounded-2xl p-3 text-ink"
      >
        <div className="flex items-center justify-between px-1 pb-2">
          <h2 className="font-display text-[13px] font-bold">Pusat Kontrol</h2>
          <SlidersHorizontal className="size-3.5 text-umber" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-pressed={theme === "light"}
            className={cn(
              "flex min-h-14 flex-col items-start justify-between rounded-xl border p-2.5 text-left transition",
              theme === "light"
                ? "border-white/70 bg-white/70 text-[#1f1915]"
                : "border-white/10 bg-white/5 text-ink hover:bg-white/10",
            )}
          >
            <Sun className="size-4" aria-hidden="true" />
            <span className="text-[11px] font-semibold">Terang</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-pressed={theme === "dark"}
            className={cn(
              "flex min-h-14 flex-col items-start justify-between rounded-xl border p-2.5 text-left transition",
              theme === "dark"
                ? "border-white/25 bg-black/60 text-[#f5efe6]"
                : "border-white/10 bg-white/5 text-ink hover:bg-white/10",
            )}
          >
            <Moon className="size-4" aria-hidden="true" />
            <span className="text-[11px] font-semibold">Gelap</span>
          </button>
        </div>

        <div className="mt-2 rounded-xl border border-white/10 bg-white/5 p-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <label htmlFor="cc-blur">Intensitas kaca</label>
            <span className="font-mono text-[10px] text-umber">{blur}px</span>
          </div>
          <input
            id="cc-blur"
            type="range"
            min={0}
            max={40}
            step={2}
            value={blur}
            onChange={(event) => setBlur(Number(event.target.value))}
            className="mt-2 w-full accent-[var(--color-terracotta)]"
          />
        </div>

        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {WALLPAPERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setWallpaper(item.id)}
              aria-pressed={wallpaper === item.id}
              aria-label={`Wallpaper ${item.label}`}
              title={item.label}
              className={cn(
                "relative aspect-[4/3] overflow-hidden rounded-lg border bg-cover bg-center transition",
                wallpaper === item.id
                  ? "border-paper ring-2 ring-paper/60"
                  : "border-white/15 opacity-85 hover:opacity-100",
              )}
              style={{
                backgroundImage: item.url
                  ? `url("${item.url}")`
                  : "linear-gradient(to bottom, #2C3E52, #C98D5F 65%, #2B211A)",
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setSettingsPane("display");
            openWindow("pengaturan");
            close();
          }}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-[11px] font-semibold transition hover:bg-white/15"
        >
          <AppIcon name="settings" className="size-4" />
          Buka Pengaturan Tampilan
        </button>
      </section>
    </div>
  );
}
