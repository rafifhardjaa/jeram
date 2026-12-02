"use client";

export function StatusBar() {
  return (
    <footer className="pointer-events-none absolute inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-4 sm:px-5">
      <div className="pointer-events-auto flex w-full max-w-[1180px] items-center justify-between gap-3 rounded-full border border-clay/80 bg-paper/80 px-3 py-2 font-mono text-[9px] tracking-[0.08em] text-umber shadow-window backdrop-blur-xl sm:px-4">
        <span className="flex min-w-0 items-center gap-2">
          <span className="size-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
          <span className="truncate">Semarang · Jawa Tengah</span>
        </span>
        <span className="hidden shrink-0 lg:inline">
          Geser jendela. Klik untuk menaikkan lapisan.
        </span>
        <span className="shrink-0">
          <span className="hidden sm:inline">1-4 kawasan · Esc tutup</span>
          <span className="sm:hidden">1-4 · Esc</span>
        </span>
      </div>
    </footer>
  );
}
