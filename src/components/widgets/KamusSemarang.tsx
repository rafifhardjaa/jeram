"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";
import { DICTIONARY } from "@/data/dictionary";
import { cn } from "@/lib/utils";
import type { DictionaryCategory } from "@/types/culture";

const CATEGORY_STYLES: Record<
  DictionaryCategory,
  { background: string; color: string }
> = {
  Kawasan: { background: "#E1EBE2", color: "#2F5543" },
  Tradisi: { background: "#F7E3D9", color: "#8F3A1F" },
  Kuliner: { background: "#FAEBCB", color: "#7A4E08" },
  Arsitektur: { background: "#DDEDED", color: "#245558" },
  Bahasa: { background: "#F3E4D4", color: "#6B3F25" },
};

interface KamusSemarangProps {
  className?: string;
}

export function KamusSemarang({ className }: KamusSemarangProps) {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? DICTIONARY.filter((entry) =>
        [entry.term, entry.meaning, entry.category, entry.note ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : DICTIONARY;

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <label
        htmlFor="kamus-search"
        className="font-mono text-[10px] tracking-[0.18em] text-umber uppercase"
      >
        Cari kosakata
      </label>
      <div className="relative mt-2">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-umber"
          aria-hidden="true"
        />
        <input
          id="kamus-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari kata, misalnya lumpia"
          autoComplete="off"
          className="h-11 w-full rounded-lg border border-clay bg-paper pr-10 pl-9 text-sm text-ink placeholder:text-umber focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Hapus pencarian"
            className="absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-umber transition hover:bg-canvas hover:text-ink"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] tracking-[0.08em] text-umber">
          {results.length} dari {DICTIONARY.length} kata
        </p>
        <p className="font-mono text-[9px] tracking-[0.06em] text-umber">
          Kamus Semarangan
        </p>
      </div>

      {results.length > 0 ? (
        <ul className="scroll-window -mr-1 mt-2 space-y-2 overflow-y-auto pr-1">
          {results.map((entry) => {
            const style = CATEGORY_STYLES[entry.category];

            return (
              <li
                key={entry.term}
                className="rounded-xl border border-clay bg-paper p-3.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg leading-tight text-ink">
                    {entry.term}
                  </h3>
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] tracking-[0.08em]"
                    style={{
                      backgroundColor: style.background,
                      color: style.color,
                    }}
                  >
                    {entry.category}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-5 text-umber">
                  {entry.meaning}
                </p>
                {entry.note ? (
                  <p className="mt-1.5 border-l-2 border-clay pl-2 font-mono text-[9px] leading-4 text-umber">
                    {entry.note}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-clay bg-paper/60 p-5 text-center">
          <p className="font-display text-lg text-ink">Belum ada kata yang cocok</p>
          <p className="mt-1 text-xs leading-5 text-umber">
            Coba kata lain seperti lumpia, dugderan, blenduk, atau pasar johar.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 rounded-full border border-clay bg-paper px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] text-ink transition hover:bg-canvas"
          >
            Tampilkan semua kata
          </button>
        </div>
      )}
    </div>
  );
}
