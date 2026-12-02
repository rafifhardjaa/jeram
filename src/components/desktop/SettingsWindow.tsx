"use client";

import {
  Check,
  ExternalLink,
  Info,
  Monitor,
  Moon,
  Sun,
} from "lucide-react";
import Link from "next/link";
import { AppIcon } from "@/components/ui/AppIcon";
import { PHOTO_LIST } from "@/data/credits";
import { WALLPAPERS } from "@/data/wallpapers";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useUIStore, type SettingsPane } from "@/store/useUIStore";

const PANES: Array<{ id: SettingsPane; label: string; icon: typeof Monitor }> = [
  { id: "display", label: "Tampilan", icon: Monitor },
  { id: "about", label: "Tentang & Pintasan", icon: Info },
];

const TEXT_STEPS = [
  { value: 0.94, label: "Kecil" },
  { value: 1, label: "Standar" },
  { value: 1.1, label: "Besar" },
];

const SHORTCUTS = [
  { keys: "⌘ Space", label: "Buka Spotlight" },
  { keys: "⌘ W", label: "Tutup jendela aktif" },
  { keys: "⌘ N", label: "Catatan baru" },
  { keys: "⌘ ,", label: "Buka Pengaturan" },
  { keys: "⌘ 1–4", label: "Pindah kawasan di Finder" },
  { keys: "⌘ ⇧ D", label: "Ganti tema terang atau gelap" },
];

function previewUrl(url: string | null): string {
  if (!url) {
    return "linear-gradient(160deg, #2C3E52, #C98D5F 62%, #2B211A)";
  }

  return `url("${url.replace("w=1200", "w=360")}")`;
}

export function SettingsWindow() {
  const pane = useUIStore((state) => state.settingsPane);
  const setPane = useUIStore((state) => state.setSettingsPane);
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const wallpaper = useSettingsStore((state) => state.wallpaper);
  const setWallpaper = useSettingsStore((state) => state.setWallpaper);
  const blur = useSettingsStore((state) => state.blur);
  const setBlur = useSettingsStore((state) => state.setBlur);
  const textScale = useSettingsStore((state) => state.textScale);
  const setTextScale = useSettingsStore((state) => state.setTextScale);

  const photographers = Array.from(
    new Map(
      PHOTO_LIST.map((photo) => [
        photo.photographer,
        { name: photo.photographer, url: photo.photographerUrl },
      ]),
    ).values(),
  );

  return (
    <div className="flex min-h-[28rem] flex-col sm:h-full sm:flex-row">
      <aside className="flex shrink-0 flex-col border-b border-[var(--ui-clay)] bg-canvas/70 sm:w-48 sm:border-r sm:border-b-0">
        <div className="flex items-center gap-2 px-3 py-3">
          <AppIcon name="settings" className="size-8" />
          <span className="font-display text-[12px] font-bold text-ink">
            Pengaturan
          </span>
        </div>
        <nav aria-label="Bagian pengaturan" className="px-2 pb-3">
          {PANES.map((item) => {
            const Icon = item.icon;
            const active = pane === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPane(item.id)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "mb-1 flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11px] font-semibold transition",
                  active
                    ? "bg-ink text-paper"
                    : "text-ink hover:bg-ink/10",
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="scroll-window min-h-0 flex-1 overflow-y-auto px-5 py-5">
        {pane === "display" ? (
          <div className="mx-auto max-w-[34rem]">
            <h3 className="font-display text-xl text-ink">Tampilan</h3>
            <p className="mt-1 text-xs leading-5 text-umber">
              Atur tema, wallpaper, ketebalan kaca, dan ukuran teks. Semua
              pilihan disimpan di peramban kamu.
            </p>

            <section className="mt-5 border-t border-[var(--ui-clay)] pt-4">
              <h4 className="text-[11px] font-semibold text-ink">Tema</h4>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <ThemeCard
                  active={theme === "light"}
                  label="Terang"
                  caption="Happy Earth Daylight"
                  icon={<Sun className="size-4" aria-hidden="true" />}
                  onClick={() => setTheme("light")}
                />
                <ThemeCard
                  active={theme === "dark"}
                  label="Gelap"
                  caption="Semarang Malam"
                  icon={<Moon className="size-4" aria-hidden="true" />}
                  onClick={() => setTheme("dark")}
                />
              </div>
            </section>

            <section className="mt-5 border-t border-[var(--ui-clay)] pt-4">
              <h4 className="text-[11px] font-semibold text-ink">Wallpaper</h4>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {WALLPAPERS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setWallpaper(item.id)}
                    aria-pressed={wallpaper === item.id}
                    className="group text-left"
                  >
                    <span
                      className={cn(
                        "block aspect-[4/3] rounded-lg border bg-cover bg-center transition",
                        wallpaper === item.id
                          ? "border-ink ring-2 ring-ink/40"
                          : "border-[var(--ui-clay)] group-hover:border-umber/60",
                      )}
                      style={{ backgroundImage: previewUrl(item.url) }}
                    />
                    <span className="mt-1 block truncate text-[10px] text-umber">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-5 border-t border-[var(--ui-clay)] pt-4">
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="settings-blur" className="text-[11px] font-semibold text-ink">
                  Intensitas kaca
                </label>
                <span className="font-mono text-[10px] text-umber">{blur}px</span>
              </div>
              <input
                id="settings-blur"
                type="range"
                min={0}
                max={40}
                step={2}
                value={blur}
                onChange={(event) => setBlur(Number(event.target.value))}
                className="mt-2 w-full accent-[var(--color-terracotta)]"
              />
              <p className="mt-1 text-[10px] leading-4 text-umber">
                Nilai kecil membuat kaca lebih bening, nilai besar membuat
                latar belakang lebih kabur.
              </p>
            </section>

            <section className="mt-5 border-t border-[var(--ui-clay)] pt-4">
              <h4 className="text-[11px] font-semibold text-ink">Ukuran teks</h4>
              <div className="mt-2 flex gap-1.5">
                {TEXT_STEPS.map((step) => (
                  <button
                    key={step.value}
                    type="button"
                    onClick={() => setTextScale(step.value)}
                    aria-pressed={Math.abs(textScale - step.value) < 0.01}
                    className={cn(
                      "min-h-9 flex-1 rounded-md border px-2 text-[11px] font-semibold transition",
                      Math.abs(textScale - step.value) < 0.01
                        ? "border-ink bg-ink text-paper"
                        : "border-[var(--ui-clay)] text-umber hover:text-ink",
                    )}
                  >
                    {step.label}
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="mx-auto max-w-[34rem]">
            <div className="flex items-center gap-3">
              <AppIcon name="finder" className="size-12" />
              <div>
                <h3 className="font-display text-xl leading-tight text-ink">
                  Semarang OS
                </h3>
                <p className="font-mono text-[10px] text-umber">
                  Kota yang Menumpuk Dirinya
                </p>
              </div>
            </div>

            <p className="mt-4 text-[13px] leading-7 text-umber">
              Semarang OS adalah meja kerja digital untuk menjelajahi empat
              lapisan budaya Kota Semarang: Kota Lama, Pecinan, Kauman, dan
              Warak Ngendog. Dibuat sebagai proyek eksplorasi budaya untuk lomba
              web budaya Kota Semarang.
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-2 border-t border-[var(--ui-clay)] pt-4 text-[11px]">
              <div>
                <dt className="font-mono text-[9px] text-umber">Koordinat</dt>
                <dd className="mt-0.5 text-ink">06°58&apos;S 110°25&apos;E</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] text-umber">Zona waktu</dt>
                <dd className="mt-0.5 text-ink">WIB, Asia/Jakarta</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] text-umber">Teknologi</dt>
                <dd className="mt-0.5 text-ink">Next.js, Motion, Tailwind</dd>
              </div>
              <div>
                <dt className="font-mono text-[9px] text-umber">Penyimpanan</dt>
                <dd className="mt-0.5 text-ink">Catatan dan tema di peramban</dd>
              </div>
            </dl>

            <section className="mt-5 border-t border-[var(--ui-clay)] pt-4">
              <h4 className="text-[11px] font-semibold text-ink">
                Pintasan keyboard
              </h4>
              <dl className="mt-2 grid gap-1.5 sm:grid-cols-2">
                {SHORTCUTS.map((item) => (
                  <div
                    key={item.keys}
                    className="flex items-center justify-between gap-2"
                  >
                    <dt className="text-[11px] text-umber">{item.label}</dt>
                    <dd className="shrink-0 rounded border border-[var(--ui-clay)] bg-canvas px-1.5 py-0.5 font-mono text-[9px] text-ink">
                      {item.keys}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-5 border-t border-[var(--ui-clay)] pt-4">
              <h4 className="text-[11px] font-semibold text-ink">
                Kredit fotografi
              </h4>
              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                {photographers.map((person) => (
                  <li key={person.name}>
                    <a
                      href={person.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-8 items-center gap-1 text-[11px] text-umber underline decoration-[var(--ui-clay)] underline-offset-4 transition hover:text-ink"
                    >
                      {person.name}
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[10px] leading-4 text-umber">
                Seluruh foto berasal dari Unsplash dan digunakan sesuai
                lisensinya.
              </p>
            </section>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--ui-clay)] pt-4">
              <Link
                href="/privacy-policy"
                className="inline-flex min-h-9 items-center gap-1 text-[11px] text-ink underline decoration-[var(--ui-clay)] underline-offset-4"
              >
                Kebijakan privasi
                <ExternalLink className="size-3" aria-hidden="true" />
              </Link>
              <a
                href="https://unsplash.com"
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-9 items-center gap-1 text-[11px] text-umber underline decoration-[var(--ui-clay)] underline-offset-4 hover:text-ink"
              >
                Unsplash
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ThemeCard({
  active,
  label,
  caption,
  icon,
  onClick,
}: {
  active: boolean;
  label: string;
  caption: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex min-h-16 items-start justify-between gap-2 rounded-lg border p-2.5 text-left transition",
        active
          ? "border-ink bg-ink/5 ring-1 ring-ink/30"
          : "border-[var(--ui-clay)] hover:border-umber/60",
      )}
    >
      <span>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ink">
          {icon}
          {label}
        </span>
        <span className="mt-0.5 block text-[9px] text-umber">{caption}</span>
      </span>
      {active ? (
        <Check className="size-3.5 shrink-0 text-ink" aria-hidden="true" />
      ) : null}
    </button>
  );
}
