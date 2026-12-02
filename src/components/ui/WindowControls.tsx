"use client";

import { Maximize2, Minimize2, Minus, X } from "lucide-react";

interface WindowControlsProps {
  title: string;
  maximized: boolean;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
}

const BUTTON =
  "group grid size-3.5 place-items-center rounded-full ring-1 ring-black/15 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function WindowControls({
  title,
  maximized,
  onMinimize,
  onMaximize,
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
          className="size-2.5 text-[#7a140d] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
          strokeWidth={3.5}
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
          className="size-2.5 text-[#8a5a00] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
          strokeWidth={3.5}
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        onClick={onMaximize}
        aria-label={
          maximized
            ? `Pulihkan ukuran jendela ${title}`
            : `Perbesar jendela ${title}`
        }
        title={maximized ? "Pulihkan" : "Perbesar"}
        className={`${BUTTON} bg-[#28C840]`}
      >
        {maximized ? (
          <Minimize2
            className="size-2.5 text-[#0b5d1e] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
            strokeWidth={3.5}
            aria-hidden="true"
          />
        ) : (
          <Maximize2
            className="size-2.5 text-[#0b5d1e] opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100"
            strokeWidth={3.5}
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
}
