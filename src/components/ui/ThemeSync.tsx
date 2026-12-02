"use client";

import { useEffect } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";

export function ThemeSync() {
  const theme = useSettingsStore((state) => state.theme);
  const blur = useSettingsStore((state) => state.blur);
  const textScale = useSettingsStore((state) => state.textScale);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.setProperty("--ui-blur", `${blur}px`);
    document.documentElement.style.fontSize = `${16 * textScale}px`;
  }, [theme, blur, textScale]);

  return null;
}
