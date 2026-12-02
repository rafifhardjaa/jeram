"use client";

import { Minus, X } from "lucide-react";

interface WindowControlsProps {
  title: string;
  onMinimize: () => void;
  onClose: () => void;
}

export function WindowControls({
  title,
  onMinimize,
  onClose,
}: WindowControlsProps) {
  return (
    <div
      className="flex items-center gap-1"
      onPointerDown={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        onClick={onMinimize}
        aria-label={`Minimalkan jendela ${title}`}
        title="Minimalkan"
        className="grid size-8 place-items-center rounded-full text-umber transition hover:bg-canvas hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <Minus className="size-4" strokeWidth={2.2} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label={`Tutup jendela ${title}`}
        title="Tutup"
        className="grid size-8 place-items-center rounded-full text-umber transition hover:bg-terracotta hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <X className="size-4" strokeWidth={2.2} aria-hidden="true" />
      </button>
    </div>
  );
}
