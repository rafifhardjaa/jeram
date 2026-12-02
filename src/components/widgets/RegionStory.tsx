import { PhotoGallery } from "@/components/widgets/PhotoGallery";
import { cn } from "@/lib/utils";
import type { RegionLayer } from "@/types/culture";

interface RegionStoryProps {
  region: RegionLayer;
  showPhotos?: boolean;
  photoViewport?: "desktop" | "mobile";
  className?: string;
}

export function RegionStory({
  region,
  showPhotos = true,
  photoViewport,
  className,
}: RegionStoryProps) {
  return (
    <div className={cn("space-y-5", className)}>
      <p className="text-sm leading-7 font-medium text-ink">{region.summary}</p>

      <div className="space-y-3 text-sm leading-7 text-umber">
        {region.storyParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 36)}>{paragraph}</p>
        ))}
      </div>

      <div>
        <h3 className="font-display text-[15px] font-semibold text-ink">
          Jejak yang bisa dijumpai
        </h3>
        <ul className="mt-2 space-y-1.5">
          {region.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-baseline gap-2 text-[13px] leading-5 text-ink"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] size-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: region.accentInk }}
              />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      {showPhotos && region.photos.length > 0 ? (
        <div>
          <div className="flex items-end justify-between gap-3 border-t border-clay pt-4">
            <h3 className="font-display text-lg text-ink">Arsip foto</h3>
            <span className="font-mono text-[9px] tracking-[0.12em] text-umber">
              {String(region.photos.length).padStart(2, "0")} foto
            </span>
          </div>
          <PhotoGallery
            photos={region.photos}
            onlyOn={photoViewport}
            className="mt-3"
          />
          <p className="mt-3 text-[10px] leading-4 text-umber">
            Ketuk foto untuk membaca cerita dan melihat kredit fotografer di
            Unsplash.
          </p>
        </div>
      ) : null}
    </div>
  );
}
