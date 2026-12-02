"use client";

import { Minus, X } from "lucide-react";

interface WindowControlsProps {
  title: string;
  onMinimize: () => void;
  onClose: () => void;
}

const BUTTON =
  "group grid size-4 place-items-center rounded-full ring-1 ring-ink/15 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function WindowControls({
  title,
  onMinimize,
  onClose,
}: WindowControlsProps) {
  return (
    <div
      className="flex items-center gap-2"
      onPointerDown={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={`Tutup jendela ${title}`}
        title="Tutup"
        className={`${BUTTON} bg-[#FF5F57]`}
      >
        <X
          className="size-2.5 text-ink/60 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
          strokeWidth={3}
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        onClick={onMinimize}
        aria-label={`Minimalkan jendela ${title}`}
        title="Minimalkan"
        className={`${BUTTON} bg-[#FEBC2E]`}
      >
        <Minus
          className="size-2.5 text-ink/60 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
          strokeWidth={3}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
