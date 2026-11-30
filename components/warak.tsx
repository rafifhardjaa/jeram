"use client";

import { useState } from "react";
import { WarakArt } from "./art";

type PartKey = "head" | "body" | "wings";

const PARTS: {
  key: PartKey;
  name: string;
  from: string;
  note: string;
}[] = [
  {
    key: "head",
    name: "Kepala naga",
    from: "Tionghoa",
    note: "Naga membawa keberuntungan dan air. Di Semarang, ia datang bersama pedagang, klenteng, dan lampion di Gang Lombok.",
  },
  {
    key: "body",
    name: "Badan kambing",
    from: "Arab",
    note: "Kambing menandai kehadiran pedagang Arab di kota pelabuhan: ternak, rempah, dan kampung yang tumbuh di sekitar pasar.",
  },
  {
    key: "wings",
    name: "Sayap burung",
    from: "Jawa",
    note: "Sayap burung adalah bumi tempat keduanya mendarat — sawah, kampung, dan bahasa Jawa yang menampung semua yang datang.",
  },
];

export function Warak() {
  const [on, setOn] = useState<Record<PartKey, boolean>>({
    head: false,
    body: false,
    wings: false,
  });
  const [last, setLast] = useState<PartKey | null>(null);

  const all = PARTS.every((p) => on[p.key]);
  const activeNote = last
    ? PARTS.find((p) => p.key === last)?.note
    : "Tiga bagian, tiga asal. Pasang satu per satu.";

  function toggle(key: PartKey) {
    setOn((prev) => ({ ...prev, [key]: !prev[key] }));
    setLast(key);
  }

  return (
    <div className="warak__grid">
      <div>
        <figure className="warak__stage">
          <WarakArt parts={on} />
          <figcaption className="warak__hintline">
            {all ? "Warak Ngendog — lengkap" : `${PARTS.filter((p) => on[p.key]).length} / 3 bagian terpasang`}
          </figcaption>
        </figure>
      </div>

      <div>
        <p className="kicker" style={{ color: "var(--vermilion)" }}>
          Fitur interaktif
        </p>
        <h2 className="display" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", marginTop: "0.5rem" }}>
          Rakit Warak Ngendog
        </h2>
        <p style={{ marginTop: "1rem", color: "var(--ink-soft)", maxWidth: "40ch" }}>
          Setiap Dugderan, makhluk ini diarak keliling kota. Tidak ada yang pernah melihatnya
          di alam liar — karena ia memang dibuat dari potongan-potongan yang berbeda.
        </p>

        <div className="warak__controls">
          {PARTS.map((p) => (
            <button
              key={p.key}
              type="button"
              className="part"
              aria-pressed={on[p.key]}
              onClick={() => toggle(p.key)}
            >
              <span className="part__dot" aria-hidden="true" />
              <span className="part__name">{p.name}</span>
              <span className="part__from">{p.from}</span>
            </button>
          ))}
        </div>

        <p className="warak__note" aria-live="polite">
          {activeNote}
        </p>

        <p className={`warak__done${all ? " is-on" : ""}`} aria-hidden={!all}>
          Naga, kambing, burung. Tiga yang tak mungkin berdiri bersama — di sini mereka satu
          badan. Itu Semarang.
        </p>
      </div>
    </div>
  );
}
