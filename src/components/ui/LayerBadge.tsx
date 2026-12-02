import { cn } from "@/lib/utils";

interface LayerBadgeProps {
  number: string;
  softColor: string;
  inkColor: string;
  className?: string;
  label?: string;
}

export function LayerBadge({
  number,
  softColor,
  inkColor,
  className,
  label,
}: LayerBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-2 font-mono text-[11px] font-semibold tracking-[0.14em]",
        className,
      )}
      style={{ backgroundColor: softColor, color: inkColor }}
    >
      {label ?? number}
    </span>
  );
}
