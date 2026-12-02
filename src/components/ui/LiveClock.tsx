"use client";

import { useSyncExternalStore } from "react";
import { formatWibDate, formatWibMenu, formatWibTime } from "@/lib/utils";

const listeners = new Set<() => void>();
let current = 0;
let timer: ReturnType<typeof setInterval> | null = null;

function emit() {
  current = Date.now();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (timer === null) {
    current = Date.now();
    timer = setInterval(emit, 1000);
    listeners.forEach((listener) => listener());
  }

  return () => {
    listeners.delete(listener);

    if (listeners.size === 0 && timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  };
}

function getSnapshot() {
  return current;
}

function getServerSnapshot() {
  return 0;
}

interface LiveClockProps {
  className?: string;
  showDate?: boolean;
}

export function LiveClock({ className, showDate = false }: LiveClockProps) {
  const timestamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = timestamp > 0 ? new Date(timestamp) : null;

  return (
    <span className={className}>
      <time dateTime={now?.toISOString()}>
        {now ? formatWibTime(now) : "--.--.--"}
        <span className="ml-1 text-[0.72em] tracking-[0.12em]">WIB</span>
      </time>
      {showDate ? (
        <span className="mt-0.5 block text-[0.62em] tracking-[0.14em] text-umber/80 uppercase">
          {now ? formatWibDate(now) : "Semarang"}
        </span>
      ) : null}
    </span>
  );
}

export function MenuClock({ className }: { className?: string }) {
  const timestamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = timestamp > 0 ? new Date(timestamp) : null;

  return (
    <time
      dateTime={now?.toISOString()}
      className={className}
      title="Waktu Indonesia Barat"
    >
      {now ? formatWibMenu(now) : "Memuat waktu"}
    </time>
  );
}
