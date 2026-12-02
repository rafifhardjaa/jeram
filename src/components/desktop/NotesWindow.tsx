"use client";

import { Plus, StickyNote, Trash2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/useHydrated";
import { useNotesStore } from "@/store/useNotesStore";

export function NotesWindow() {
  const notes = useNotesStore((state) => state.notes);
  const addNote = useNotesStore((state) => state.addNote);
  const updateNote = useNotesStore((state) => state.updateNote);
  const removeNote = useNotesStore((state) => state.removeNote);
  const [activeId, setActiveId] = useState<string | null>(null);
  const hydrated = useHydrated();

  const active =
    notes.find((note) => note.id === activeId) ?? notes[0] ?? null;
  const currentId = active?.id ?? null;

  function createNote() {
    setActiveId(addNote());
  }

  if (!hydrated) {
    return (
      <div className="grid min-h-[26rem] place-items-center p-6 text-center">
        <p className="text-xs text-umber">Memuat catatan dari peramban…</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[26rem] flex-col sm:h-full sm:min-h-[30rem] sm:flex-row">
      <aside className="flex shrink-0 flex-col border-b border-[var(--ui-clay)] bg-canvas/60 sm:w-52 sm:border-r sm:border-b-0">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="font-mono text-[9px] tracking-[0.08em] text-umber">
            {notes.length} catatan
          </span>
          <button
            type="button"
            onClick={createNote}
            aria-label="Buat catatan baru"
            title="Catatan baru"
            className="grid size-7 place-items-center rounded-md text-umber transition hover:bg-ink/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>

        <ul className="scroll-window max-h-40 overflow-y-auto px-1.5 pb-2 sm:max-h-none sm:flex-1">
          {notes.map((note) => (
            <li key={note.id}>
              <button
                type="button"
                onClick={() => setActiveId(note.id)}
                aria-current={note.id === currentId ? "true" : undefined}
                className={cn(
                  "mb-1 block w-full rounded-md px-2 py-1.5 text-left transition",
                  note.id === currentId
                    ? "bg-ink text-paper"
                    : "text-ink hover:bg-ink/10",
                )}
              >
                <span className="block truncate font-display text-[12px] font-semibold">
                  {note.title || "Tanpa judul"}
                </span>
                <span
                  className={cn(
                    "mt-0.5 block truncate text-[10px]",
                    note.id === currentId ? "text-paper/65" : "text-umber",
                  )}
                >
                  {note.body.trim() || "Catatan kosong"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {active ? (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--ui-clay)] px-4 py-1.5">
            <span className="flex items-center gap-1.5 font-mono text-[9px] text-umber">
              <StickyNote className="size-3" aria-hidden="true" />
              Disimpan di peramban
            </span>
            <button
              type="button"
              onClick={() => removeNote(active.id)}
              aria-label={`Hapus catatan ${active.title || "tanpa judul"}`}
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 font-mono text-[9px] text-umber transition hover:bg-ink/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <Trash2 className="size-3" aria-hidden="true" />
              Hapus
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col px-5 py-4">
            <label htmlFor="note-title" className="sr-only">
              Judul catatan
            </label>
            <input
              id="note-title"
              value={active.title}
              onChange={(event) =>
                updateNote(active.id, { title: event.target.value })
              }
              placeholder="Judul catatan"
              className="w-full bg-transparent font-display text-[1.45rem] leading-tight font-bold text-ink placeholder:text-umber/55 focus:outline-none"
            />
            <label htmlFor="note-body" className="sr-only">
              Isi catatan
            </label>
            <textarea
              id="note-body"
              value={active.body}
              onChange={(event) =>
                updateNote(active.id, { body: event.target.value })
              }
              placeholder="Tulis kesanmu tentang Semarang di sini…"
              className="scroll-window mt-2 min-h-[14rem] w-full flex-1 resize-none bg-transparent text-[13.5px] leading-7 text-umber placeholder:text-umber/55 focus:outline-none"
            />
          </div>
        </div>
      ) : (
        <div className="grid flex-1 place-items-center p-6 text-center">
          <div>
            <p className="font-display text-lg text-ink">Belum ada catatan</p>
            <p className="mt-1 max-w-[30ch] text-xs leading-5 text-umber">
              Buat satu catatan untuk menyimpan kesanmu tentang Semarang.
            </p>
            <button
              type="button"
              onClick={createNote}
              className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-2 text-[11px] font-semibold text-paper transition hover:opacity-90"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Catatan baru
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
