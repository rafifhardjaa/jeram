"use client";

import { REGION_MAP } from "@/data/regions";
import { STORY_BEATS } from "@/data/story";
import { cn } from "@/lib/utils";
import type { RegionId } from "@/types/culture";

interface StoryTimelineProps {
  onSelectRegion: (id: RegionId) => void;
  className?: string;
}

export function StoryTimeline({ onSelectRegion, className }: StoryTimelineProps) {
  return (
    <ol className={cn("relative space-y-3 border-l border-clay pl-5", className)}>
      {STORY_BEATS.map((beat, index) => {
        const region = REGION_MAP[beat.region];

        return (
          <li key={`${beat.year}-${beat.title}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-4 -left-[1.6rem] size-2.5 rounded-full ring-4 ring-canvas"
              style={{ backgroundColor: region.accentColor }}
            />
            <div className="rounded-xl border border-clay bg-paper p-3.5 shadow-window">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.08em] text-umber">
                  {String(index + 1).padStart(2, "0")} · {beat.year}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectRegion(beat.region)}
                  className="inline-flex min-h-8 items-center rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.04em] transition hover:brightness-95"
                  style={{
                    backgroundColor: region.accentSoft,
                    color: region.accentInk,
                  }}
                >
                  {region.shortTitle}
                </button>
              </div>
              <h3 className="mt-1.5 font-display text-lg leading-snug font-bold text-ink">
                {beat.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-6 text-umber">
                {beat.body}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
