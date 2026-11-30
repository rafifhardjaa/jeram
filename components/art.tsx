/* Decorative silhouettes for the layered-city dioramas. */

export function HeroArt() {
  return (
    <div className="art" aria-hidden="true">
      <div className="art__layer art__layer--far" data-speed="0.18">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice">
          <path d="M0 508 Q140 470 280 490 T560 478 T840 496 T1120 470 L1200 486 V700 H0Z" />
          <rect x="180" y="430" width="52" height="80" />
          <rect x="238" y="446" width="34" height="64" />
          <rect x="640" y="422" width="60" height="88" />
          <rect x="706" y="444" width="30" height="66" />
          <path d="M900 430 l40 -34 40 34 v80 h-80z" />
          <rect x="1000" y="440" width="44" height="70" />
        </svg>
      </div>

      <div className="art__layer art__layer--mid" data-speed="0.42">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice">
          {/* colonial facades */}
          <path d="M60 620 V470 h150 v150z" />
          <path d="M72 470 l63 -46 63 46z" />
          <path d="M230 620 V500 h120 v120z" />
          <path d="M244 500 l46 -32 46 32z" />
          {/* blenduk dome */}
          <path d="M372 620 V520 h96 v100z" />
          <path d="M372 520 Q420 452 468 520z" />
          <rect x="414" y="446" width="12" height="26" />
          {/* lawang sewu pair */}
          <path d="M500 620 V486 h64 v134z" />
          <path d="M508 486 l24 -30 24 30z" />
          <path d="M576 620 V486 h64 v134z" />
          <path d="M584 486 l24 -30 24 30z" />
          {/* klenteng roofline */}
          <path d="M660 620 V540 h150 v80z" />
          <path d="M650 540 q30 -34 85 -34 t85 34 q-40 -12 -85 -12 t-85 12z" />
          <path d="M672 506 q22 -26 63 -26 t63 26 q-30 -10 -63 -10 t-63 10z" />
          {/* minaret + dome */}
          <rect x="860" y="420" width="26" height="200" />
          <path d="M860 420 q13 -26 26 0z" />
          <path d="M900 620 V548 q40 -42 80 0 v72z" />
          <rect x="1010" y="500" width="130" height="120" />
          <path d="M1010 500 l65 -40 65 40z" />
        </svg>
      </div>

      <div className="art__layer art__layer--near" data-speed="0.72">
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice">
          {/* foreground rooftops */}
          <path d="M0 700 V648 l84 -34 84 34 v8 l70 -26 70 26 v6 l98 -42 98 42 v44z" />
          <path d="M624 700 v-56 l62 -26 62 26 v56z" />
          <path d="M806 700 v-74 l92 -36 92 36 v74z" />
          <path d="M1004 700 v-44 l58 -24 58 24 v44z" />
          {/* tree canopies */}
          <circle cx="20" cy="628" r="52" />
          <circle cx="70" cy="656" r="38" />
          <circle cx="1150" cy="640" r="46" />
        </svg>
      </div>
    </div>
  );
}

export function KotaLamaArt() {
  return (
    <div className="art" aria-hidden="true">
      <div className="art__layer art__layer--far" data-speed="0.16">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          <path d="M0 560 Q200 520 400 540 T800 530 T1200 548 V800 H0Z" />
          <rect x="120" y="470" width="70" height="90" />
          <rect x="960" y="486" width="90" height="74" />
        </svg>
      </div>

      <div className="art__layer art__layer--mid" data-speed="0.38">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          {/* main colonial block */}
          <path d="M120 640 V470 h260 v170z" />
          <path d="M140 470 l110 -52 110 52z" />
          <path d="M110 470 h280 v-16 h-280z" />
          {/* windows */}
          <g fill="var(--paper-2)" opacity="0.55">
            <rect x="150" y="510" width="34" height="60" rx="16" />
            <rect x="212" y="510" width="34" height="60" rx="16" />
            <rect x="274" y="510" width="34" height="60" rx="16" />
            <rect x="336" y="510" width="34" height="60" rx="16" />
          </g>
          {/* second block with dome */}
          <path d="M430 640 V500 h150 v140z" />
          <path d="M430 500 Q505 410 580 500z" />
          <rect x="499" y="404" width="12" height="30" />
          <path d="M620 640 V520 h110 v120z" />
          <path d="M620 520 h110 l-12 -22 h-86z" />
          <path d="M760 640 V486 h180 v154z" />
          <path d="M776 486 l74 -44 74 44z" />
          <path d="M980 640 V520 h140 v120z" />
          <path d="M988 520 h124 l-10 -20 h-104z" />
        </svg>
      </div>

      <div className="art__layer art__layer--near" data-speed="0.62">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          {/* canal edge */}
          <path d="M0 800 V690 h1200 v110z" />
          <path d="M0 690 h1200 v-10 h-1200z" opacity="0.6" />
          {/* bridge arches */}
          <g fill="var(--paper-2)" opacity="0.5">
            <path d="M180 800 v-52 q40 -34 80 0 v52z" />
            <path d="M340 800 v-52 q40 -34 80 0 v52z" />
            <path d="M500 800 v-52 q40 -34 80 0 v52z" />
          </g>
          {/* railing */}
          <g stroke="currentColor" strokeWidth="6" fill="none">
            <path d="M0 700 h1200" />
            <path d="M60 700 v46 M180 700 v46 M300 700 v46 M420 700 v46 M540 700 v46 M660 700 v46 M780 700 v46 M900 700 v46 M1020 700 v46 M1140 700 v46" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function PecinanArt() {
  return (
    <div className="art" aria-hidden="true">
      <div className="art__layer art__layer--far" data-speed="0.16">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          <path d="M0 580 Q220 540 440 556 T880 544 T1200 560 V800 H0Z" />
        </svg>
      </div>

      <div className="art__layer art__layer--mid" data-speed="0.36">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          {/* shophouses */}
          <g>
            <path d="M40 660 V520 h150 v140z" />
            <path d="M32 520 h166 l-10 -20 h-146z" />
            <path d="M220 660 V500 h160 v160z" />
            <path d="M212 500 h176 l-10 -22 h-156z" />
            <path d="M410 660 V470 h180 v190z" />
            <path d="M400 470 h200 l-12 -24 h-176z" />
            <path d="M620 660 V510 h150 v150z" />
            <path d="M612 510 h166 l-10 -20 h-146z" />
            <path d="M800 660 V480 h170 v180z" />
            <path d="M790 480 h190 l-12 -24 h-166z" />
            <path d="M1000 660 V530 h160 v130z" />
            <path d="M992 530 h176 l-10 -20 h-156z" />
          </g>
          {/* temple tiers */}
          <g>
            <path d="M470 470 q40 -46 105 -46 t105 46 q-52 -16 -105 -16 t-105 16z" />
            <path d="M492 424 q34 -38 83 -38 t83 38 q-42 -12 -83 -12 t-83 12z" />
            <path d="M516 386 q26 -30 59 -30 t59 30 q-30 -8 -59 -8 t-59 8z" />
            <rect x="566" y="336" width="10" height="22" />
          </g>
        </svg>
      </div>

      <div className="art__layer art__layer--near" data-speed="0.6">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          <path d="M0 800 V700 q160 -26 320 0 t320 -8 t320 10 t240 -6 V800z" />
          {/* lantern strings */}
          <path d="M0 430 Q300 470 600 436 T1200 444" fill="none" stroke="currentColor" strokeWidth="3" />
          <g>
            <path d="M180 462 h56 v72 q-28 16 -56 0z" />
            <path d="M120 520 h48 v62 q-24 14 -48 0z" />
            <path d="M620 436 h56 v72 q-28 16 -56 0z" />
            <path d="M700 500 h48 v62 q-24 14 -48 0z" />
            <path d="M980 452 h56 v72 q-28 16 -56 0z" />
          </g>
          {/* foreground eave */}
          <path d="M0 800 V716 q140 -70 300 -70 t300 70 h-36 q-134 -56 -264 -56 t-264 56z" />
        </svg>
      </div>
    </div>
  );
}

export function KaumanArt() {
  return (
    <div className="art" aria-hidden="true">
      <div className="art__layer art__layer--far" data-speed="0.16">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          <path d="M0 570 Q200 530 400 546 T800 538 T1200 552 V800 H0Z" />
          <path d="M120 570 l30 -60 30 60z" />
          <path d="M980 570 l26 -52 26 52z" />
        </svg>
      </div>

      <div className="art__layer art__layer--mid" data-speed="0.36">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          {/* mosque dome */}
          <path d="M420 660 V520 h260 v140z" />
          <path d="M420 520 Q550 404 680 520z" />
          <rect x="543" y="398" width="14" height="34" />
          <path d="M550 398 q0 -22 12 -30 q12 8 12 30z" />
          {/* umbrella ribs */}
          <g stroke="var(--paper-2)" strokeWidth="4" opacity="0.5">
            <path d="M550 470 L470 520 M550 470 L630 520 M550 470 L550 524" />
          </g>
          {/* minaret */}
          <rect x="740" y="380" width="40" height="280" />
          <path d="M740 380 q20 -40 40 0z" />
          <path d="M740 460 h40 M740 500 h40 M740 540 h40" stroke="var(--paper-2)" strokeWidth="3" opacity="0.6" />
          {/* kampung roofs */}
          <g>
            <path d="M60 660 V566 h110 v94z" />
            <path d="M52 566 l63 -40 63 40z" />
            <path d="M200 660 V590 h96 v70z" />
            <path d="M194 590 l54 -34 54 34z" />
            <path d="M860 660 V560 h120 v100z" />
            <path d="M852 560 l68 -44 68 44z" />
            <path d="M1010 660 V586 h120 v74z" />
            <path d="M1002 586 l68 -40 68 40z" />
          </g>
        </svg>
      </div>

      <div className="art__layer art__layer--near" data-speed="0.6">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice">
          <path d="M0 800 V706 q160 -30 320 -4 t320 8 t320 -12 t240 4 V800z" />
          {/* palms */}
          <g>
            <path d="M110 800 V640" stroke="currentColor" strokeWidth="10" />
            <path d="M110 640 q-50 -30 -96 -12 q40 -34 96 -18z" />
            <path d="M110 640 q50 -34 100 -14 q-44 -32 -100 -16z" />
            <path d="M110 640 q-18 -46 -60 -66 q44 8 66 56z" />
            <path d="M110 640 q26 -44 70 -58 q-34 4 -70 48z" />
          </g>
          <g>
            <path d="M1090 800 V654" stroke="currentColor" strokeWidth="9" />
            <path d="M1090 654 q-46 -26 -88 -10 q36 -30 88 -16z" />
            <path d="M1090 654 q46 -30 92 -12 q-40 -28 -92 -14z" />
            <path d="M1090 654 q-14 -40 -52 -58 q38 6 58 50z" />
          </g>
          {/* kampung fence */}
          <g stroke="currentColor" strokeWidth="5">
            <path d="M0 742 h1200" />
            <path d="M40 742 v58 M140 742 v58 M240 742 v58 M340 742 v58 M440 742 v58 M540 742 v58 M640 742 v58 M740 742 v58 M840 742 v58 M940 742 v58 M1040 742 v58 M1140 742 v58" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function WarakArt({ parts }: { parts: Record<"head" | "body" | "wings", boolean> }) {
  const body = (
    <>
      <path d="M196 372 q-18 -96 58 -118 q56 -16 128 -8 q72 8 78 66 q4 44 -18 60z" />
      <path d="M220 366 h30 v46 h-30z" />
      <path d="M290 370 h28 v42 h-28z" />
      <path d="M386 372 h28 v42 h-28z" />
      <path d="M436 366 h30 v48 h-30z" />
      <path d="M188 300 q-34 -6 -42 -34 q34 2 44 22z" />
    </>
  );

  const head = (
    <g transform="translate(-6 0)">
      <path d="M186 306 q-56 -12 -74 -56 q44 4 66 22 q-12 -40 10 -62 q26 26 30 60 q14 -10 34 0 q-8 30 -34 34 q-10 14 -32 2z" />
      <path d="M212 214 q-18 -26 4 -44 q20 16 20 40z" />
      <path d="M232 236 q10 -26 34 -30 q-6 28 -22 38z" />
      <path d="M150 300 q22 14 48 8 l-4 12 q-26 6 -46 -10z" />
      <circle cx="206" cy="262" r="5" fill="var(--paper)" />
    </g>
  );

  const wings = (
    <>
      <path d="M258 268 q-64 -70 -140 -56 q44 20 62 46 q-36 -10 -58 4 q40 12 60 34 q28 -8 38 -16z" />
      <path d="M392 260 q60 -74 138 -62 q-44 22 -62 48 q36 -10 58 4 q-40 14 -60 36 q-28 -8 -38 -16z" />
    </>
  );

  return (
    <svg viewBox="0 0 640 480" aria-hidden="true">
      {/* ground */}
      <ellipse cx="320" cy="408" rx="220" ry="18" fill="rgba(23,18,13,0.10)" />

      {/* faint guide so the empty stage still reads as a creature */}
      <g fill="var(--ink)" opacity="0.13">
        {head}
        {body}
        {wings}
      </g>

      <g
        className={`warak__part${parts.body ? " is-on" : ""}`}
        fill="var(--ink)"
      >
        {body}
      </g>

      <g
        className={`warak__part${parts.head ? " is-on" : ""}`}
        fill="var(--ink)"
      >
        {head}
      </g>

      <g
        className={`warak__part${parts.wings ? " is-on" : ""}`}
        fill="var(--ink)"
      >
        {wings}
      </g>
    </svg>
  );
}
