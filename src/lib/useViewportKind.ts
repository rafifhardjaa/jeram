"use client";

import { useCallback, useSyncExternalStore } from "react";

export type ViewportKind = "mobile" | "desktop";

const DESKTOP_QUERY = "(min-width: 768px)";

export function useViewportKind(): ViewportKind | null {
  const subscribe = useCallback((listener: () => void) => {
    const media = window.matchMedia(DESKTOP_QUERY);
    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, []);

  const getSnapshot = useCallback(
    (): ViewportKind => (window.matchMedia(DESKTOP_QUERY).matches ? "desktop" : "mobile"),
    [],
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
