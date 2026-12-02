"use client";

import { FinderWindow } from "@/components/desktop/FinderWindow";
import { MapWindow } from "@/components/desktop/MapWindow";
import { NotesWindow } from "@/components/desktop/NotesWindow";
import { PreviewWindow } from "@/components/desktop/PreviewWindow";
import { SettingsWindow } from "@/components/desktop/SettingsWindow";
import { TextEditWindow } from "@/components/desktop/TextEditWindow";
import type { WindowId } from "@/types/culture";

interface WindowContentProps {
  id: WindowId;
}

export function WindowContent({ id }: WindowContentProps) {
  if (id === "finder") {
    return <FinderWindow />;
  }

  if (id === "textedit") {
    return <TextEditWindow />;
  }

  if (id === "preview") {
    return <PreviewWindow />;
  }

  if (id === "peta") {
    return <MapWindow />;
  }

  if (id === "catatan") {
    return <NotesWindow />;
  }

  return <SettingsWindow />;
}
