"use client";

import {
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Images,
  MapPin,
} from "lucide-react";
import { AppIcon } from "@/components/ui/AppIcon";
import { RegionStory } from "@/components/widgets/RegionStory";
import { WarakExplorer } from "@/components/widgets/WarakExplorer";
import { PhotoGallery } from "@/components/widgets/PhotoGallery";
import { REGIONS, REGION_FOLDER_LABEL, getRegion } from "@/data/regions";
import { STORY_BEATS } from "@/data/story";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";

export function FinderWindow() {
  const regionId = useWindowStore((state) => state.activeRegion);
  const regionTrail = useWindowStore((state) => state.regionTrail);
  const regionIndex = useWindowStore((state) => state.regionIndex);
  const visitRegion = useWindowStore((state) => state.visitRegion);
  const backRegion = useWindowStore((state) => state.backRegion);
  const forwardRegion = useWindowStore((state) => state.forwardRegion);
  const openWindow = useWindowStore((state) => state.openWindow);

  const region = getRegion(regionId);
  const fileCount = region.photos.length;
  const folderName = REGION_FOLDER_LABEL[region.id];

  return (
    <div className="@container flex min-h-full">
      <aside className="sticky top-0 hidden w-40 shrink-0 self-start border-r border-[var(--ui-clay)] bg-[var(--ui-menu)] px-2 py-3 backdrop-blur-2xl backdrop-saturate-150 sm:block">
        <p className="px-1.5 font-mono text-[9px] tracking-[0.1em] text-umber uppercase">
          Favorit
        </p>
        <ul className="mt-1.5 space-y-0.5">
          {REGIONS.map((item) => {
            const active = item.id === regionId;

            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => visitRegion(item.id)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "flex min-h-8 w-full items-center gap-1.5 rounded-md px-1.5 text-left transition",
                    active
                      ? "bg-ink/10 text-ink"
                      : "text-umber hover:bg-ink/5 hover:text-ink",
                  )}
                >
                  <AppIcon name="folder" className="size-4 shrink-0" />
                  <span className="min-w-0 flex-1 truncate text-[11px] font-medium">
                    {REGION_FOLDER_LABEL[item.id]}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 px-1.5 font-mono text-[9px] tracking-[0.1em] text-umber uppercase">
          Semarang
        </p>
        <p className="mt-1 px-1.5 text-[10px] leading-4 text-umber">
          Empat lapisan kota dalam satu meja kerja.
        </p>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 border-b border-[var(--ui-clay)] bg-paper px-2.5 py-1 text-[10px] text-umber">
          <button
            type="button"
            onClick={backRegion}
            disabled={regionIndex === 0}
            aria-label="Kawasan sebelumnya"
            className="grid size-6 shrink-0 place-items-center rounded transition hover:bg-ink/10 hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ChevronLeft className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={forwardRegion}
            disabled={regionIndex >= regionTrail.length - 1}
            aria-label="Kawasan berikutnya"
            className="grid size-6 shrink-0 place-items-center rounded transition hover:bg-ink/10 hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </button>
          <FolderOpen className="ml-1 size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate font-mono">Semarang / {folderName}</span>
          <span className="ml-auto shrink-0 font-mono text-[9px]">
            {fileCount} berkas
          </span>
        </div>

        <div className="p-4 sm:p-5 @2xl:grid @2xl:grid-cols-12 @2xl:gap-6">
          <div className="min-w-0 @2xl:col-span-7">
            <div className="flex items-baseline gap-3">
              <span
                className="font-display text-[3.1rem] leading-[0.8] tracking-[-0.05em]"
                style={{ color: region.accentInk }}
                aria-hidden="true"
              >
                {region.number}
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.04em] text-umber">
                  {region.era}
                </p>
                <h3 className="mt-0.5 font-display text-2xl leading-tight text-ink">
                  {region.title}
                </h3>
                <p className="mt-0.5 text-[12px] leading-4 text-umber">
                  {region.subtitle}
                </p>
              </div>
            </div>

            {region.id === "warak" ? <WarakExplorer className="mt-5" /> : null}

            <RegionStory
              region={region}
              showPhotos={false}
              photoViewport="desktop"
              className="mt-5"
            />

            <section className="mt-6 border-t border-[var(--ui-clay)] pt-4">
              <h3 className="font-display text-[15px] font-semibold text-ink">
                Lini masa singkat
              </h3>
              <ol className="mt-2 space-y-2">
                {STORY_BEATS.map((beat) => (
                  <li
                    key={`${beat.year}-${beat.title}`}
                    className="flex gap-3 text-[12px] leading-5"
                  >
                    <span className="w-14 shrink-0 font-mono text-[10px] text-umber">
                      {beat.year}
                    </span>
                    <span className="text-ink">{beat.title}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="mt-6 min-w-0 space-y-4 border-t border-[var(--ui-clay)] pt-4 @2xl:col-span-5 @2xl:mt-0 @2xl:border-t-0 @2xl:border-l @2xl:pt-0 @2xl:pl-6">
            {region.photos.length > 0 ? (
              <section>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-[15px] font-semibold text-ink">
                    Arsip foto
                  </h3>
                  <span className="font-mono text-[9px] text-umber">
                    {region.photos.length} berkas
                  </span>
                </div>
                <PhotoGallery
                  photos={region.photos.slice(0, 2)}
                  columns={2}
                  onlyOn="desktop"
                  className="mt-2"
                  sizes="(max-width: 768px) 40vw, 180px"
                />
                <button
                  type="button"
                  onClick={() => openWindow("preview")}
                  className="mt-2 inline-flex min-h-8 items-center gap-1.5 rounded-full border border-clay bg-paper px-3 font-mono text-[10px] text-ink transition hover:border-umber/40 hover:bg-canvas"
                >
                  <Images className="size-3.5" aria-hidden="true" />
                  Lihat semua foto
                </button>
              </section>
            ) : null}

            <section className="rounded-xl border border-clay bg-canvas p-3.5">
              <p className="font-mono text-[9px] tracking-[0.12em] text-umber uppercase">
                Fakta singkat
              </p>
              <dl className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <dt className="font-mono text-[9px] text-umber">Era</dt>
                  <dd className="mt-0.5 text-ink">{region.era}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] text-umber">Berkas</dt>
                  <dd className="mt-0.5 text-ink">{fileCount} foto</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] text-umber">Lapisan</dt>
                  <dd className="mt-0.5 text-ink">{region.number} dari 04</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] text-umber">Kota</dt>
                  <dd className="mt-0.5 text-ink">Semarang</dd>
                </div>
              </dl>
            </section>

            <section className="rounded-xl border border-clay bg-paper p-3.5">
              <div className="flex items-center gap-1.5">
                <MapPin
                  className="size-3.5 shrink-0"
                  style={{ color: region.accentInk }}
                  aria-hidden="true"
                />
                <p className="font-mono text-[9px] tracking-[0.12em] text-umber uppercase">
                  Lokasi
                </p>
              </div>
              <p className="mt-1.5 font-display text-[15px] leading-snug text-ink">
                {region.mapQuery}
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-umber">
                06°58&apos;S 110°25&apos;E
              </p>
              <div
                aria-hidden="true"
                className="relative mt-2 h-16 overflow-hidden rounded-lg border border-clay bg-[linear-gradient(90deg,var(--ui-clay)_1px,transparent_1px),linear-gradient(var(--ui-clay)_1px,transparent_1px)] bg-[size:18px_18px]"
              >
                <span className="absolute top-1/2 left-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-paper shadow">
                  <MapPin className="size-3" aria-hidden="true" />
                </span>
              </div>
              <button
                type="button"
                onClick={() => openWindow("peta")}
                className="mt-2 inline-flex min-h-8 items-center gap-1.5 rounded-full bg-ink px-3 font-mono text-[10px] text-paper transition hover:bg-umber"
              >
                Buka peta
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </button>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
