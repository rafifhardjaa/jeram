"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useWindowStore } from "@/store/useWindowStore";
import { useViewportKind } from "@/lib/useViewportKind";
import { cn } from "@/lib/utils";
import type { UnsplashPhotoAsset } from "@/types/culture";

interface LazyPhotoProps {
  photo: UnsplashPhotoAsset;
  sizes: string;
}

function LazyPhoto({ photo, sizes }: LazyPhotoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) {
      return;
    }

    const node = containerRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "420px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={containerRef} className="absolute inset-0">
      {visible ? (
        <Image
          src={photo.url}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          loading="lazy"
          fetchPriority="low"
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div
          role="img"
          aria-label={photo.alt}
          className="size-full bg-canvas"
        />
      )}
    </div>
  );
}

interface PhotoGalleryProps {
  photos: UnsplashPhotoAsset[];
  columns?: 2 | 3;
  className?: string;
  sizes?: string;
  onlyOn?: "desktop" | "mobile";
}

export function PhotoGallery({
  photos,
  columns = 2,
  className,
  sizes,
  onlyOn,
}: PhotoGalleryProps) {
  const openPhoto = useWindowStore((state) => state.openPhoto);
  const viewport = useViewportKind();

  if (photos.length === 0 || (onlyOn && viewport !== onlyOn)) {
    return null;
  }

  const imageSizes =
    sizes ??
    (columns === 3
      ? "(max-width: 768px) 50vw, 260px"
      : "(max-width: 768px) 50vw, 300px");

  return (
    <ul
      className={cn(
        "grid items-start gap-3",
        columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2",
        className,
      )}
    >
      {photos.map((photo) => (
        <li key={photo.id} className="min-w-0">
          <button
            type="button"
            onClick={() => openPhoto(photo.id)}
            title={photo.title}
            className="group block w-full overflow-hidden rounded-xl border border-clay bg-paper text-left shadow-[0_2px_8px_-4px_rgba(38,30,24,0.18)] transition duration-300 hover:-translate-y-0.5 hover:border-umber/40 hover:shadow-window"
          >
            <span
              className={cn(
                "relative block overflow-hidden bg-canvas",
                photo.aspectRatio === "portrait"
                  ? "aspect-[4/5]"
                  : photo.aspectRatio === "square"
                    ? "aspect-square"
                    : "aspect-[4/3]",
              )}
            >
              <LazyPhoto photo={photo} sizes={imageSizes} />
              <span className="absolute right-2 bottom-2 rounded-full bg-ink/80 px-2 py-1 font-mono text-[9px] tracking-[0.12em] text-paper uppercase opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                Perbesar
              </span>
            </span>
            <span className="block px-3 py-2.5">
              <span className="block truncate font-display text-sm font-semibold text-ink">
                {photo.title}
              </span>
              <span className="mt-0.5 block truncate font-mono text-[9px] tracking-[0.06em] text-umber">
                Foto: {photo.photographer}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
