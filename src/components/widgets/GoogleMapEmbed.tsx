"use client";

import { ExternalLink, MapPin } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface GoogleMapEmbedProps {
  query: string;
  label: string;
  className?: string;
}

export function GoogleMapEmbed({ query, label, className }: GoogleMapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&hl=id&z=15&output=embed`;
  const externalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden rounded-xl border border-clay bg-[#eef1e8]",
        className,
      )}
    >
      {loaded ? (
        <iframe
          key={embedSrc}
          src={embedSrc}
          title={`Peta Google ${label}`}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 26%, rgba(75,122,99,0.18), transparent 55%), radial-gradient(circle at 74% 68%, rgba(229,162,54,0.18), transparent 52%), repeating-linear-gradient(0deg, rgba(38,30,24,0.05) 0 1px, transparent 1px 34px), repeating-linear-gradient(90deg, rgba(38,30,24,0.05) 0 1px, transparent 1px 34px)",
          }}
        >
          <span className="grid size-11 place-items-center rounded-full border border-clay bg-paper text-terracotta-deep shadow-window">
            <MapPin className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-base font-bold text-ink">
              Peta asli {label}
            </p>
            <p className="mx-auto mt-1 max-w-xs text-[11px] leading-5 text-umber">
              Peta Google dimuat hanya saat kamu memintanya, jadi halaman tetap
              ringan saat pertama dibuka.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-mono text-[10px] tracking-[0.04em] text-paper transition hover:bg-umber"
          >
            Tampilkan peta Google
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {loaded ? (
        <a
          href={externalUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="absolute right-2 bottom-2 inline-flex min-h-9 items-center gap-1 rounded-full border border-clay bg-paper/95 px-3 py-1.5 font-mono text-[9px] tracking-[0.04em] text-ink shadow-window transition hover:bg-canvas"
        >
          Buka di Google Maps
          <ExternalLink className="size-3" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}
