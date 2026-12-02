"use client";

import { REGIONS } from "@/data/regions";
import { cn } from "@/lib/utils";
import type { RegionId } from "@/types/culture";

const ZONE_POSITIONS: Record<RegionId, { left: string; top: string }> = {
  "kota-lama": { left: "43%", top: "27%" },
  pecinan: { left: "67%", top: "43%" },
  kauman: { left: "38%", top: "61%" },
  warak: { left: "57%", top: "79%" },
};

interface MapCanvasProps {
  selectedId: RegionId;
  onSelect: (id: RegionId) => void;
  className?: string;
}

export function MapCanvas({ selectedId, onSelect, className }: MapCanvasProps) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] overflow-hidden rounded-xl border border-clay bg-[#f3eadf]",
        className,
      )}
    >
      <svg
        viewBox="0 0 640 480"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="640" height="480" fill="#f3eadf" />
        <path
          d="M0 0H640V92C566 112 512 88 438 104C368 119 318 94 250 108C182 122 130 100 64 114C40 119 18 116 0 110Z"
          fill="#3D8387"
          opacity="0.18"
        />
        <path
          d="M0 108C40 116 74 120 112 112C180 98 230 122 298 106C366 90 418 116 486 100C540 88 590 112 640 92V480H0Z"
          fill="#FFFDF9"
          opacity="0.55"
        />
        <path
          d="M0 150C62 138 122 158 182 148C242 138 300 160 360 150C420 140 482 162 540 150C578 142 612 146 640 152"
          fill="none"
          stroke="#E2D5C3"
          strokeWidth="2"
        />
        <path
          d="M70 470C104 408 122 360 132 310C142 260 168 224 214 194C260 164 320 150 372 136"
          fill="none"
          stroke="#3D8387"
          strokeWidth="10"
          opacity="0.16"
          strokeLinecap="round"
        />
        <path
          d="M76 470C110 408 128 360 138 310C148 260 174 224 220 194C266 164 326 150 378 136"
          fill="none"
          stroke="#245558"
          strokeWidth="1.5"
          strokeDasharray="4 7"
          opacity="0.35"
        />
        <g
          opacity="0.35"
          stroke="#5E5044"
          strokeWidth="1.5"
          strokeDasharray="5 6"
        >
          <path d="M92 372C172 342 246 334 310 306C374 278 438 260 520 250" />
          <path d="M190 438C218 386 246 338 286 294C326 250 360 210 390 164" />
          <path d="M338 438C360 388 376 338 398 292C420 246 452 206 496 174" />
        </g>
        <g>
          <ellipse
            cx="280"
            cy="152"
            rx="102"
            ry="48"
            fill="#D96B43"
            opacity="0.18"
            transform="rotate(-8 280 152)"
          />
          <ellipse
            cx="430"
            cy="214"
            rx="92"
            ry="44"
            fill="#E5A236"
            opacity="0.2"
            transform="rotate(10 430 214)"
          />
          <ellipse
            cx="244"
            cy="292"
            rx="86"
            ry="48"
            fill="#4B7A63"
            opacity="0.18"
            transform="rotate(-6 244 292)"
          />
          <path
            d="M314 390C352 344 424 330 474 360C520 388 520 430 470 446C420 462 344 442 314 390Z"
            fill="#3D8387"
            opacity="0.16"
          />
        </g>
        <g
          fill="#5E5044"
          opacity="0.45"
          fontFamily="monospace"
          fontSize="9"
          letterSpacing="2"
        >
          <text x="24" y="44">
            LAUT JAWA
          </text>
          <text x="468" y="460">
            PETA IMAJINER
          </text>
        </g>
        <g transform="translate(568 54)">
          <circle r="24" fill="#FFFDF9" opacity="0.75" />
          <circle r="24" fill="none" stroke="#E2D5C3" />
          <path d="M0 -16L6 6L0 2L-6 6Z" fill="#261E18" />
          <text
            y="-28"
            textAnchor="middle"
            fill="#5E5044"
            fontFamily="monospace"
            fontSize="8"
          >
            U
          </text>
        </g>
        <g stroke="#E2D5C3" strokeWidth="1">
          <line x1="20" y1="20" x2="44" y2="20" />
          <line x1="20" y1="20" x2="20" y2="44" />
        </g>
      </svg>

      {REGIONS.map((region) => {
        const selected = selectedId === region.id;
        const position = ZONE_POSITIONS[region.id];

        return (
          <button
            key={region.id}
            type="button"
            onClick={() => onSelect(region.id)}
            aria-pressed={selected}
            title={`Pilih ${region.title} di peta`}
            className={cn(
              "absolute flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-left shadow-window backdrop-blur-sm transition",
              selected
                ? "border-ink bg-ink text-paper"
                : "border-clay bg-paper/90 text-ink hover:border-umber/50",
            )}
            style={{
              left: position.left,
              top: position.top,
              zIndex: 2,
            }}
          >
            <span className="font-mono text-[9px] opacity-70">
              {region.number}
            </span>
            <span className="font-display text-xs font-semibold">
              {region.shortTitle}
            </span>
          </button>
        );
      })}
    </div>
  );
}
