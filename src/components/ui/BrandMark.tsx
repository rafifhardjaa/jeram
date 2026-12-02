import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span
      className={cn(
        "relative grid size-10 shrink-0 place-items-center rounded-xl border border-clay bg-paper shadow-[0_4px_12px_-6px_rgba(38,30,24,0.35)]",
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="size-3/4" focusable="false">
        <rect
          x="3"
          y="10"
          width="20"
          height="18"
          rx="4"
          fill="#3D8387"
          opacity="0.9"
        />
        <rect
          x="6"
          y="7"
          width="20"
          height="18"
          rx="4"
          fill="#E5A236"
          opacity="0.95"
        />
        <rect x="9" y="4" width="20" height="18" rx="4" fill="#D96B43" />
        <path
          d="M14 10h10M14 14h7M14 18h4"
          stroke="#FFFDF9"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
