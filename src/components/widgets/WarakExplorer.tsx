"use client";

import { useState } from "react";
import { WARAK_PART_MAP, WARAK_PARTS } from "@/data/warak";
import { cn } from "@/lib/utils";
import type { WarakPart } from "@/types/culture";

interface WarakExplorerProps {
  className?: string;
}

export function WarakExplorer({ className }: WarakExplorerProps) {
  const [activeId, setActiveId] = useState<WarakPart["id"]>("kepala");
  const active = WARAK_PART_MAP[activeId];

  function partClass(id: WarakPart["id"]): string {
    return cn(
      "cursor-pointer transition-opacity duration-300",
      activeId === id ? "opacity-100" : "opacity-60",
    );
  }



  return (
    <div className={cn("grid gap-5 sm:grid-cols-[1.12fr_1fr]", className)}>
      <div className="relative overflow-hidden rounded-xl border border-clay bg-paper">
        <svg
          viewBox="0 0 480 360"
          className="h-auto w-full"
          role="img"
          aria-label="Ilustrasi Warak Ngendog dengan kepala naga, badan buraq, kaki kambing, dan telur di bawah tubuhnya."
        >
          <path
            d="M46 318V176C46 76 126 30 240 30C354 30 434 76 434 176V318Z"
            fill={active.accent}
            className="transition-colors duration-500"
          />
          <path
            d="M64 318V178C64 90 136 48 240 48C344 48 416 90 416 178V318Z"
            fill="none"
            stroke="#E2D5C3"
            strokeWidth="1.5"
          />
          <circle cx="240" cy="112" r="52" fill="#E5A236" opacity="0.2" />
          <circle
            cx="240"
            cy="112"
            r="64"
            fill="none"
            stroke="#E5A236"
            strokeWidth="1"
            strokeDasharray="3 7"
            opacity="0.5"
          />
          <ellipse cx="248" cy="313" rx="148" ry="12" fill="#261E18" opacity="0.06" />

          <g
            className={partClass("badan")}
            aria-hidden="true"
            onClick={() => setActiveId("badan")}
          >
            <path
              d="M342 212C388 200 400 158 372 138"
              fill="none"
              stroke="#C98A2E"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M372 138C382 124 398 124 404 136C394 138 388 148 384 158Z"
              fill="#E5A236"
              stroke="#261E18"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M168 206C168 162 208 142 258 145C310 148 346 172 346 212C346 248 310 266 256 266C202 266 168 248 168 206Z"
              fill="#F0C26A"
              stroke="#261E18"
              strokeWidth="2.5"
            />
            <path
              d="M195 174C226 158 272 155 304 164"
              fill="none"
              stroke="#FFFDF9"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.35"
            />
            <path
              d="M304 172C322 144 352 138 370 154C356 160 346 176 338 192Z"
              fill="#3D8387"
              stroke="#261E18"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M318 166C332 156 346 154 358 158M316 176C330 168 342 166 352 170"
              fill="none"
              stroke="#FFFDF9"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M202 184C236 172 296 172 326 188L316 222C286 208 242 208 212 222Z"
              fill="#3D8387"
              stroke="#261E18"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M218 200L308 200M216 210L310 210M232 190L232 214M264 188L264 214M296 190L296 214"
              stroke="#FFFDF9"
              strokeWidth="1.5"
              opacity="0.55"
            />
            <path
              d="M156 190C142 168 146 142 168 126L198 154C182 168 178 188 190 208Z"
              fill="#F0C26A"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </g>

          <g
            className={partClass("kaki")}
            aria-hidden="true"
            onClick={() => setActiveId("kaki")}
          >
            <path
              d="M198 246C194 266 191 286 189 299L204 302C210 284 214 266 219 250Z"
              fill="#E5A236"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M226 250C222 270 220 288 219 301L234 303C238 288 241 270 244 252Z"
              fill="#E5A236"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M292 250C290 270 289 288 289 301L304 303C306 288 308 270 312 252Z"
              fill="#E5A236"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M318 246C322 266 325 286 327 299L312 302C306 284 302 266 297 250Z"
              fill="#E5A236"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M187 298H205V309H187Z" fill="#261E18" />
            <path d="M217 300H235V311H217Z" fill="#261E18" />
            <path d="M287 300H305V311H287Z" fill="#261E18" />
            <path d="M325 298H343V309H325Z" fill="#261E18" />
          </g>

          <g
            className={partClass("endog")}
            aria-hidden="true"
            onClick={() => setActiveId("endog")}
          >
            <ellipse
              cx="262"
              cy="284"
              rx="25"
              ry="30"
              fill="#FFFDF9"
              stroke="#261E18"
              strokeWidth="2.5"
            />
            <circle cx="252" cy="276" r="4" fill="#D96B43" opacity="0.55" />
            <circle cx="271" cy="290" r="3.5" fill="#4B7A63" opacity="0.55" />
            <circle cx="259" cy="301" r="2.8" fill="#E5A236" opacity="0.65" />
          </g>

          <g
            className={partClass("kepala")}
            aria-hidden="true"
            onClick={() => setActiveId("kepala")}
          >
            <path
              d="M150 126C144 106 152 92 168 84C160 102 160 114 164 128Z"
              fill="#FFFDF9"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M176 130C180 110 192 102 206 108C194 118 190 130 190 142Z"
              fill="#FFFDF9"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M168 132C146 116 114 120 96 138C82 152 86 170 102 177C116 183 132 178 144 169L155 183L174 174L184 154L184 136Z"
              fill="#D96B43"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M96 160C112 160 128 153 140 145"
              fill="none"
              stroke="#261E18"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M104 164L111 157L118 164L125 157L132 164"
              fill="none"
              stroke="#FFFDF9"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="140"
              cy="145"
              r="6"
              fill="#FFFDF9"
              stroke="#261E18"
              strokeWidth="2"
            />
            <circle cx="139" cy="145" r="2.5" fill="#261E18" />
            <circle cx="112" cy="143" r="2" fill="#261E18" opacity="0.7" />
            <path
              d="M176 136L192 118L186 148L208 134L198 160L218 152L204 178L188 168Z"
              fill="#E5A236"
              stroke="#261E18"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M96 152C82 148 72 154 68 164M98 168C84 170 76 178 78 188"
              fill="none"
              stroke="#FFFDF9"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.9"
            />
          </g>
        </svg>
      </div>

      <div className="flex flex-col">
        <div
          className="grid grid-cols-2 gap-2"
          role="group"
          aria-label="Pilih bagian Warak Ngendog"
        >
          {WARAK_PARTS.map((part) => {
            const selected = part.id === activeId;

            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setActiveId(part.id)}
                aria-pressed={selected}
                className={cn(
                  "flex min-h-11 items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] font-semibold transition",
                  selected
                    ? "border-transparent shadow-sm"
                    : "border-clay bg-paper text-umber hover:border-umber/40 hover:text-ink",
                )}
                style={
                  selected
                    ? {
                        backgroundColor: part.accent,
                        color: "#261E18",
                      }
                    : undefined
                }
              >
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: part.color }}
                  aria-hidden="true"
                />
                <span className="leading-tight">{part.label}</span>
              </button>
            );
          })}
        </div>

        <div
          className="mt-3 rounded-xl border border-clay bg-paper p-4"
          aria-live="polite"
        >
          <p
            className="font-mono text-[10px] tracking-[0.18em] uppercase"
            style={{ color: active.inkColor }}
          >
            {active.origin}
          </p>
          <h3 className="mt-1 font-display text-2xl leading-tight text-ink">
            {active.label}
          </h3>
          <p className="mt-2 text-sm leading-6 text-umber">
            {active.description}
          </p>
          <p className="mt-2 text-xs leading-5 text-umber/80">{active.detail}</p>
        </div>

        <p className="mt-3 font-mono text-[9px] leading-4 tracking-[0.04em] text-umber">
          Klik bagian tubuh pada ilustrasi atau pilih nama di atas untuk membaca
          maknanya.
        </p>
      </div>
    </div>
  );
}
