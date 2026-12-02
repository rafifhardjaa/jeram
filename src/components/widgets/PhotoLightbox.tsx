"use client";

import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { PHOTO_LIST } from "@/data/credits";
import { getPhotoById, getPhotoIndex } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";

export function PhotoLightbox() {
  const activePhotoId = useWindowStore((state) => state.activePhotoId);
  const closePhoto = useWindowStore((state) => state.closePhoto);
  const stepPhoto = useWindowStore((state) => state.stepPhoto);

  const photo = getPhotoById(activePhotoId);
  const index = getPhotoIndex(activePhotoId);
  const isOpen = Boolean(photo);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [isOpen]);

  function handleTabTrap(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !dialogRef.current) {
      return;
    }

    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href]',
      ),
    ).filter((element) => element.offsetParent !== null);

    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <AnimatePresence>
      {photo ? (
        <m.div
          key="photo-lightbox"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/70 p-3 backdrop-blur-sm sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closePhoto}
        >
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            className="relative grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-clay bg-paper shadow-float md:grid-cols-[1.35fr_1fr]"
            initial={{ scale: 0.97, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: 8 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleTabTrap}
          >
            <div className="relative flex min-h-64 items-center justify-center bg-ink/90 md:min-h-full">
              <Image
                src={photo.url}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 768px) 100vw, 55vw"
                className="max-h-[48vh] w-full object-contain md:max-h-[92vh]"
              />
              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                aria-label="Foto sebelumnya"
                className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-paper/20 bg-ink/55 text-paper backdrop-blur-sm transition hover:bg-ink/80"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label="Foto berikutnya"
                className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-paper/20 bg-ink/55 text-paper backdrop-blur-sm transition hover:bg-ink/80"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="scroll-window overflow-y-auto p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] text-umber uppercase">
                    Arsip foto {String(index + 1).padStart(2, "0")} /{" "}
                    {String(PHOTO_LIST.length).padStart(2, "0")}
                  </p>
                  <h2
                    id="lightbox-title"
                    className="mt-2 font-display text-3xl leading-tight text-ink"
                  >
                    {photo.title}
                  </h2>
                  <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] text-umber">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {photo.location}
                  </p>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closePhoto}
                  aria-label="Tutup tampilan foto"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-clay bg-paper text-umber transition hover:bg-canvas hover:text-ink"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-sm leading-7 text-umber">{photo.caption}</p>

              <div className="mt-6 rounded-xl border border-clay bg-canvas/60 p-4">
                <p className="font-mono text-[9px] tracking-[0.16em] text-umber uppercase">
                  Fotografer
                </p>
                <a
                  href={photo.photographerUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-1 inline-flex items-center gap-1 font-display text-lg font-semibold text-ink underline decoration-clay decoration-1 underline-offset-4 transition hover:decoration-ink"
                >
                  {photo.photographer}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={photo.photoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 flex items-center gap-1 font-mono text-[10px] tracking-[0.04em] text-umber underline decoration-clay underline-offset-2 transition hover:text-ink"
                >
                  Lihat halaman foto di Unsplash
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 font-mono text-[9px] leading-4 tracking-[0.04em] text-umber">
                Gunakan tombol panah kiri dan kanan untuk berpindah foto. Tekan
                Esc untuk menutup.
              </p>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
