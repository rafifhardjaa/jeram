"use client";

import { FileText } from "lucide-react";
import { DICTIONARY, PERCAKAPAN } from "@/data/dictionary";
import { SEJARAH_INTRO, SEJARAH_OUTRO, STORY_BEATS } from "@/data/story";
import { cn } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";
import type { DocumentId } from "@/types/culture";

const TABS: Array<{ id: DocumentId; label: string; meta: string }> = [
  {
    id: "sejarah",
    label: "Cerita Semarang.txt",
    meta: `${STORY_BEATS.length} bab`,
  },
  {
    id: "kamus",
    label: "Kamus Semarangan.txt",
    meta: `${DICTIONARY.length} entri`,
  },
];

const CATEGORY_COUNTS = DICTIONARY.reduce<Record<string, number>>(
  (counts, entry) => {
    counts[entry.category] = (counts[entry.category] ?? 0) + 1;
    return counts;
  },
  {},
);

export function TextEditWindow() {
  const doc = useWindowStore((state) => state.activeDoc);
  const setActiveDoc = useWindowStore((state) => state.setActiveDoc);

  return (
    <div className="@container flex min-h-full flex-col">
      <div
        className="flex flex-wrap items-center gap-1 border-b border-[var(--ui-clay)] bg-[var(--ui-menu)] px-2 py-1 backdrop-blur-2xl backdrop-saturate-150"
        role="tablist"
        aria-label="Dokumen TextEdit"
      >
        {TABS.map((tab) => {
          const active = tab.id === doc;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveDoc(tab.id)}
              className={cn(
                "inline-flex min-h-7 items-center gap-1.5 rounded-md px-2 font-mono text-[10px] transition",
                active
                  ? "bg-paper text-ink shadow-sm"
                  : "text-umber hover:bg-ink/5 hover:text-ink",
              )}
            >
              <FileText className="size-3" aria-hidden="true" />
              {tab.label}
            </button>
          );
        })}
        <span className="ml-auto hidden pr-1 font-mono text-[9px] text-umber sm:block">
          {TABS.find((tab) => tab.id === doc)?.meta}
        </span>
      </div>

      <div className="@2xl:flex @2xl:items-start">
        <aside className="hidden w-56 shrink-0 border-r border-[var(--ui-clay)] bg-canvas px-4 py-5 @2xl:sticky @2xl:top-0 @2xl:block">
          <p className="font-mono text-[9px] tracking-[0.12em] text-umber uppercase">
            Daftar isi
          </p>
          {doc === "sejarah" ? (
            <ol className="mt-2 space-y-1">
              {STORY_BEATS.map((beat, index) => (
                <li key={`${beat.year}-${beat.title}`}>
                  <a
                    href={`#cerita-bab-${index + 1}`}
                    className="flex gap-2 rounded-md px-1.5 py-1 text-[11px] leading-4 text-umber transition hover:bg-ink/5 hover:text-ink"
                  >
                    <span className="font-mono text-[9px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">{beat.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="mt-2 space-y-1">
              {Object.entries(CATEGORY_COUNTS).map(([category, count]) => (
                <li
                  key={category}
                  className="flex items-center justify-between gap-2 px-1.5 py-1 text-[11px] text-umber"
                >
                  <span>{category}</span>
                  <span className="font-mono text-[9px]">{count}</span>
                </li>
              ))}
              <li>
                <a
                  href="#percakapan-pasar"
                  className="block rounded-md px-1.5 py-1 text-[11px] text-umber transition hover:bg-ink/5 hover:text-ink"
                >
                  Percakapan di pasar
                </a>
              </li>
            </ul>
          )}

          <div className="mt-5 border-t border-[var(--ui-clay)] pt-3 text-[10px] leading-4 text-umber">
            <p className="font-mono text-[9px] tracking-[0.08em] uppercase">
              {TABS.find((tab) => tab.id === doc)?.meta}
            </p>
            <p className="mt-1">
              Catatan lapangan Semarang. Simpan sebagai teks biasa, bukan
              dokumen kaya.
            </p>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <article className="mx-auto w-full max-w-2xl px-5 py-6 text-[13.5px] leading-7 text-umber sm:px-7">
            {doc === "sejarah" ? <SejarahDoc /> : <KamusDoc />}
          </article>
        </div>
      </div>
    </div>
  );
}

function SejarahDoc() {
  return (
    <>
      <p className="font-mono text-[10px] tracking-[0.05em] text-umber">
        Catatan lapangan · Semarang
      </p>
      <h3 className="mt-2 font-display text-[1.7rem] leading-tight text-ink">
        Sejarah Semarang, diceritakan pelan-pelan
      </h3>

      {SEJARAH_INTRO.map((paragraph) => (
        <p key={paragraph.slice(0, 24)} className="mt-3">
          {paragraph}
        </p>
      ))}

      <div className="mt-7 space-y-5">
        {STORY_BEATS.map((beat, index) => (
          <section
            key={`${beat.year}-${beat.title}`}
            id={`cerita-bab-${index + 1}`}
            className="scroll-mt-2 border-t border-[var(--ui-clay)] pt-4"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[10px] text-umber">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-[10px] text-umber">
                {beat.year}
              </span>
            </div>
            <h4 className="mt-1 font-display text-[1.15rem] leading-snug text-ink">
              {beat.title}
            </h4>
            <p className="mt-1.5">{beat.body}</p>
          </section>
        ))}
      </div>

      <p className="mt-6 border-t border-[var(--ui-clay)] pt-4 text-ink">
        {SEJARAH_OUTRO}
      </p>
    </>
  );
}

function KamusDoc() {
  return (
    <>
      <p className="font-mono text-[10px] tracking-[0.05em] text-umber">
        Catatan bahasa · Semarang
      </p>
      <h3 className="mt-2 font-display text-[1.7rem] leading-tight text-ink">
        Kamus Semarangan
      </h3>
      <p className="mt-3">
        Kata-kata di bawah ini sering muncul di pasar, gang, dan percakapan
        sehari-hari. Sebagian berasal dari bahasa Jawa, sebagian lagi tumbuh
        dari kehidupan pelabuhan yang selalu bertemu orang baru.
      </p>

      <dl className="mt-6 space-y-4">
        {DICTIONARY.map((entry) => (
          <div
            key={entry.term}
            className="border-t border-[var(--ui-clay)] pt-3.5"
          >
            <div className="flex items-baseline justify-between gap-3">
              <dt className="font-display text-[1.05rem] font-semibold text-ink">
                {entry.term}
              </dt>
              <span className="shrink-0 font-mono text-[9px] tracking-[0.04em] text-umber">
                {entry.category}
              </span>
            </div>
            <dd className="mt-1">{entry.meaning}</dd>
            {entry.note ? (
              <dd className="mt-1 text-[12px] text-umber italic">
                {entry.note}
              </dd>
            ) : null}
          </div>
        ))}
      </dl>

      <section
        id="percakapan-pasar"
        className="mt-7 scroll-mt-2 border-t border-[var(--ui-clay)] pt-4"
      >
        <h4 className="font-display text-[1.1rem] text-ink">
          Percakapan di pasar
        </h4>
        <p className="mt-1 text-[12px]">
          Contoh percakapan singkat saat membeli lumpia dan wingko.
        </p>
        <ol className="mt-3 space-y-2.5">
          {PERCAKAPAN.map((line) => (
            <li key={`${line.speaker}-${line.line}`}>
              <p className="text-ink">
                <span className="font-semibold">{line.speaker}:</span>{" "}
                {line.line}
              </p>
              {line.note ? (
                <p className="mt-0.5 text-[11px] text-umber italic">
                  {line.note}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
