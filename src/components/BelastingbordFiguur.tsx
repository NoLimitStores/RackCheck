"use client";

import { useEffect, useState } from "react";

/**
 * Eigen, on-brand illustratie van een belastingbord voor een palletstelling,
 * met genummerde verwijzingen (1 t/m 6) die corresponderen met de uitleg op de
 * pagina. Bewust nagetekend in de RackCheck-huisstijl, zodat er geen afbeelding
 * van derden wordt hergebruikt. De afbeelding is op mobiel aan te tikken en te
 * vergroten in een schermvullende weergave.
 */

type BadgeProps = { n: number; cx: number; cy: number };
const Badge = ({ n, cx, cy }: BadgeProps) => (
  <g>
    <circle cx={cx} cy={cy} r={15} fill="#0062f7" stroke="#ffffff" strokeWidth={2} />
    <text x={cx} y={cy + 5.5} textAnchor="middle" fontSize={16} fontWeight={700} fill="#ffffff">
      {n}
    </text>
  </g>
);

const leftRows = [
  { n: 1, label: "Max. palletgewicht", value: "1.000 kg", amber: true },
  { n: 6, label: "Aantal pallets per niveau", value: "2 pallets", amber: false },
  { n: 2, label: "Vakbelasting (per liggerpaar)", value: "2.000 kg", amber: false },
  { n: 3, label: "Veldlast (heel het stellingveld)", value: "6.000 kg", amber: false },
];

const beamTops = [170, 240, 310, 380]; // van boven naar beneden
const hLabels = [
  { text: "h4", y: 205 },
  { text: "h3", y: 275 },
  { text: "h2", y: 345 },
  { text: "h1", y: 425 },
];

function Board({ idSuffix }: { idSuffix: string }) {
  const clipId = `bb-clip-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 760 520"
      role="img"
      aria-label="Voorbeeld van een belastingbord voor een palletstelling met genummerde onderdelen: 1 maximaal palletgewicht, 2 vakbelasting, 3 veldlast, 4 vakhoogte, 5 vakbreedte en 6 aantal pallets."
      width="100%"
      height="100%"
      style={{ fontFamily: "var(--font-archivo), system-ui, sans-serif", display: "block" }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={6} y={6} width={748} height={508} rx={16} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect x={6} y={6} width={748} height={508} fill="#ffffff" />

        {/* Kopbalk */}
        <rect x={6} y={6} width={748} height={54} fill="#041020" />
        <text
          x={28}
          y={40}
          fontSize={21}
          fontWeight={700}
          fill="#ffffff"
          style={{ fontFamily: "var(--font-oswald), var(--font-archivo), system-ui, sans-serif", letterSpacing: "0.02em" }}
        >
          BELASTINGBORD PALLETSTELLING
        </text>
        <rect x={636} y={22} width={96} height={24} rx={12} fill="#0062f7" />
        <text x={684} y={39} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff" style={{ letterSpacing: "0.08em" }}>
          VOORBEELD
        </text>

        {/* Linker gegevenspaneel */}
        {leftRows.map((row, i) => {
          const y = 84 + i * 68;
          return (
            <g key={row.n}>
              <rect
                x={24}
                y={y}
                width={334}
                height={58}
                rx={10}
                fill={row.amber ? "#fff4de" : "#f2f6fb"}
                stroke={row.amber ? "#f3c45f" : "#e0e9f3"}
                strokeWidth={1.5}
              />
              {row.amber && <rect x={24} y={y} width={6} height={58} rx={3} fill="#f09c00" />}
              <Badge n={row.n} cx={54} cy={y + 29} />
              <text x={84} y={y + 24} fontSize={13} fontWeight={600} fill="#3c608c">
                {row.label}
              </text>
              <text x={84} y={y + 48} fontSize={21} fontWeight={700} fill="#041020">
                {row.value}
              </text>
            </g>
          );
        })}

        {/* Rechter schematische stelling */}
        <rect x={376} y={84} width={372} height={398} rx={12} fill="#f8fbff" stroke="#e0e9f3" strokeWidth={1.5} />
        <text x={562} y={108} textAnchor="middle" fontSize={13} fontWeight={700} fill="#3c608c" style={{ letterSpacing: "0.04em" }}>
          STELLINGCONFIGURATIE
        </text>

        {/* Staanders */}
        <rect x={470} y={130} width={14} height={340} fill="#21395a" />
        <rect x={700} y={130} width={14} height={340} fill="#21395a" />
        <rect x={462} y={470} width={30} height={9} rx={2} fill="#152740" />
        <rect x={692} y={470} width={30} height={9} rx={2} fill="#152740" />

        {/* Liggerniveaus met pallets */}
        {beamTops.map((by) => (
          <g key={by}>
            <rect x={484} y={by} width={216} height={9} rx={1} fill="#f09c00" />
            <rect x={492} y={by - 38} width={98} height={36} rx={2} fill="#dbe9ff" stroke="#558cff" strokeWidth={1.5} />
            <rect x={492} y={by - 10} width={98} height={8} fill="#8bb6ff" opacity={0.7} />
            <rect x={596} y={by - 38} width={98} height={36} rx={2} fill="#dbe9ff" stroke="#558cff" strokeWidth={1.5} />
            <rect x={596} y={by - 10} width={98} height={8} fill="#8bb6ff" opacity={0.7} />
          </g>
        ))}

        {/* Vakhoogte (4) */}
        <line x1={452} y1={135} x2={452} y2={465} stroke="#2c4a70" strokeWidth={1.5} />
        {[135, 170, 240, 310, 380, 465].map((ty) => (
          <line key={ty} x1={447} y1={ty} x2={457} y2={ty} stroke="#2c4a70" strokeWidth={1.5} />
        ))}
        {hLabels.map((h) => (
          <text key={h.text} x={424} y={h.y} textAnchor="middle" fontSize={15} fontWeight={700} fill="#21395a">
            {h.text}
          </text>
        ))}
        <Badge n={4} cx={452} cy={120} />

        {/* Vakbreedte (5) */}
        <line x1={484} y1={494} x2={700} y2={494} stroke="#2c4a70" strokeWidth={1.5} />
        <line x1={484} y1={489} x2={484} y2={499} stroke="#2c4a70" strokeWidth={1.5} />
        <line x1={700} y1={489} x2={700} y2={499} stroke="#2c4a70" strokeWidth={1.5} />
        <text x={600} y={512} textAnchor="middle" fontSize={14} fontWeight={700} fill="#21395a">
          Vakbreedte
        </text>
        <Badge n={5} cx={726} cy={494} />
      </g>

      <rect x={6} y={6} width={748} height={508} rx={16} fill="none" stroke="#c2d3e6" strokeWidth={2} />
    </svg>
  );
}

export default function BelastingbordFiguur() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <figure className="mt-6">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Vergroot het voorbeeld van het belastingbord"
        className="block w-full overflow-hidden rounded-xl border border-navy-200 bg-white p-3 text-left shadow-sm transition-colors hover:border-brand-400 sm:p-4"
      >
        <Board idSuffix="inline" />
      </button>
      <figcaption className="mt-2 flex items-center justify-center gap-1.5 text-center text-sm text-navy-500">
        <span aria-hidden>+</span>
        Tik op de afbeelding om te vergroten
      </figcaption>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vergroot belastingbord"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 p-4"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Sluiten"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl font-bold text-white hover:bg-white/20"
          >
            &times;
          </button>
          <div className="max-h-[90vh] w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="rounded-xl bg-white p-3 sm:p-5">
              <Board idSuffix="zoom" />
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
