"use client";

import { GalleryWindow } from "@/components/desktop/GalleryWindow";
import { MapWindow } from "@/components/desktop/MapWindow";
import { KamusSemarang } from "@/components/widgets/KamusSemarang";
import { RegionStory } from "@/components/widgets/RegionStory";
import { StoryTimeline } from "@/components/widgets/StoryTimeline";
import { WarakExplorer } from "@/components/widgets/WarakExplorer";
import { getRegion } from "@/data/regions";
import { isRegionWindow } from "@/lib/utils";
import { useWindowStore } from "@/store/useWindowStore";
import type { RegionLayer, WindowId } from "@/types/culture";

interface WindowContentProps {
  id: WindowId;
}

function RegionWindowContent({ region }: { region: RegionLayer }) {
  const isWarak = region.id === "warak";

  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.08em]"
          style={{
            backgroundColor: region.accentSoft,
            color: region.accentInk,
          }}
        >
          {region.era}
        </span>
        <span className="font-mono text-[9px] tracking-[0.04em] text-umber">
          {region.subtitle}
        </span>
      </div>

      {isWarak ? <WarakExplorer className="mt-4" /> : null}

      <RegionStory
        region={region}
        showPhotos={!isWarak}
        photoViewport="desktop"
        className="mt-4"
      />
    </div>
  );
}

export function WindowContent({ id }: WindowContentProps) {
  const toggleWindow = useWindowStore((state) => state.toggleWindow);

  if (isRegionWindow(id)) {
    return <RegionWindowContent region={getRegion(id)} />;
  }

  if (id === "cerita") {
    return (
      <div className="p-4 sm:p-5">
        <p className="max-w-prose text-sm leading-7 text-umber">
          Kota Semarang tumbuh dari peristiwa yang saling menumpuk. Ikuti enam
          titik pentingnya, lalu buka kawasan yang ingin kamu telusuri lebih
          dalam.
        </p>
        <StoryTimeline onSelectRegion={toggleWindow} className="mt-4" />
      </div>
    );
  }

  if (id === "galeri") {
    return <GalleryWindow onlyOn="desktop" />;
  }

  if (id === "peta") {
    return <MapWindow />;
  }

  return (
    <div className="p-4 sm:p-5">
      <KamusSemarang />
    </div>
  );
}
