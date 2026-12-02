"use client";

import Image from "next/image";
import { Images } from "lucide-react";
import { GalleryWindow } from "@/components/desktop/GalleryWindow";
import { PHOTO_LIST } from "@/data/credits";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";

export function PreviewWindow() {
  const activePhotoId = useWindowStore((state) => state.activePhotoId);
  const openPhoto = useWindowStore((state) => state.openPhoto);

  return (
    <div className="@container flex min-h-full flex-col">
      <div className="flex items-center gap-2 border-b border-[var(--ui-clay)] bg-[var(--ui-menu)] px-3 py-1.5 text-[10px] text-umber backdrop-blur-2xl backdrop-saturate-150">
        <Images className="size-3.5" aria-hidden="true" />
        <span className="font-mono">Lawang Sewu.jpg</span>
        <span className="ml-auto font-mono text-[9px]">
          {PHOTO_LIST.length} foto
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1">
          <GalleryWindow onlyOn="desktop" />
        </div>

        <aside
          aria-label="Filmstrip foto"
          className="hidden w-28 shrink-0 overflow-y-auto border-l border-[var(--ui-clay)] bg-canvas p-2 @3xl:block"
        >
          <p className="px-0.5 pb-1.5 font-mono text-[9px] tracking-[0.1em] text-umber uppercase">
            Filmstrip
          </p>
          <ul className="space-y-1.5">
            {PHOTO_LIST.map((photo) => {
              const active = photo.id === activePhotoId;

              return (
                <li key={photo.id}>
                  <button
                    type="button"
                    onClick={() => openPhoto(photo.id)}
                    aria-label={`Buka foto ${photo.title}`}
                    aria-pressed={active}
                    className={cn(
                      "relative block aspect-[4/3] w-full overflow-hidden rounded-md border bg-paper transition",
                      active
                        ? "border-ink ring-2 ring-ink/30"
                        : "border-clay hover:border-umber/50",
                    )}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="96px"
                      loading="lazy"
                      className="size-full object-cover"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
