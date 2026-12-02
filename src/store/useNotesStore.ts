"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Note {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
}

interface NotesState {
  notes: Note[];
  addNote: () => string;
  updateNote: (id: string, patch: Partial<Pick<Note, "title" | "body">>) => void;
  removeNote: (id: string) => void;
}

const SEED: Note[] = [
  {
    id: "catatan-sambutan",
    title: "Selamat datang di Semarang",
    body: "Tulis kesanmu tentang kota ini di sini. Catatan disimpan di peramban kamu sendiri, tidak dikirim ke mana pun.",
    updatedAt: 0,
  },
];

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `catatan-${Date.now()}`;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({
      notes: SEED,
      addNote: () => {
        const id = newId();

        set((state) => ({
          notes: [
            { id, title: "Catatan baru", body: "", updatedAt: Date.now() },
            ...state.notes,
          ],
        }));

        return id;
      },
      updateNote: (id, patch) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id
              ? { ...note, ...patch, updatedAt: Date.now() }
              : note,
          ),
        })),
      removeNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        })),
    }),
    { name: "semarang-notes", version: 1 },
  ),
);
