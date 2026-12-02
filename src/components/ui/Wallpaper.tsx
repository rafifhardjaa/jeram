export function Wallpaper() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 size-full"
        focusable="false"
      >
        <defs>
          <linearGradient id="wallpaper-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c3dbe3" />
            <stop offset="0.5" stopColor="#e2ecdf" />
            <stop offset="1" stopColor="#f6efe6" />
          </linearGradient>
          <linearGradient id="wallpaper-hill-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fbcb2" />
            <stop offset="1" stopColor="#b7cdc0" />
          </linearGradient>
          <linearGradient id="wallpaper-hill-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fa593" />
            <stop offset="1" stopColor="#a3bfa6" />
          </linearGradient>
          <linearGradient id="wallpaper-hill-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d8c5a8" />
            <stop offset="1" stopColor="#ecdfc9" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#wallpaper-sky)" />

        <circle cx="1112" cy="198" r="138" fill="#E5A236" opacity="0.14" />
        <circle cx="1112" cy="198" r="76" fill="#E5A236" opacity="0.16" />

        <path
          d="M0 604C150 562 258 592 364 562C470 532 542 562 644 548C764 532 862 570 968 554C1086 536 1204 574 1322 552C1366 544 1406 552 1440 558V900H0Z"
          fill="url(#wallpaper-hill-far)"
          opacity="0.75"
        />

        <g fill="#261E18" opacity="0.09">
          <rect x="118" y="628" width="74" height="44" rx="2" />
          <rect x="204" y="606" width="52" height="66" rx="2" />
          <path d="M204 606h52v-10h-52Z" />
          <path d="M228 570c14 0 24 10 24 22h-48c0-12 10-22 24-22Z" />
          <rect x="286" y="636" width="96" height="36" rx="2" />
          <rect x="404" y="612" width="40" height="60" rx="2" />
          <path d="M404 612l20-20 20 20Z" />
          <rect x="470" y="640" width="118" height="32" rx="2" />
          <rect x="612" y="622" width="46" height="50" rx="2" />
          <path d="M612 622l23-18 23 18Z" />
          <rect x="682" y="646" width="88" height="26" rx="2" />
        </g>

        <path
          d="M0 692C124 648 242 678 348 654C454 630 524 664 634 652C764 638 862 676 974 658C1096 638 1212 674 1326 654C1372 646 1408 654 1440 660V900H0Z"
          fill="url(#wallpaper-hill-mid)"
          opacity="0.62"
        />

        <path
          d="M0 784C144 744 266 776 384 754C504 732 608 766 728 756C856 746 972 778 1096 760C1220 742 1336 776 1440 758V900H0Z"
          fill="url(#wallpaper-hill-near)"
          opacity="0.8"
        />

        <g stroke="#261E18" strokeWidth="2" opacity="0.06">
          <path d="M0 736C180 712 360 742 540 726C720 710 900 740 1080 724C1260 708 1350 726 1440 718" />
          <path d="M0 830C200 804 400 836 600 818C800 800 1000 832 1200 814C1320 803 1390 816 1440 812" />
        </g>
      </svg>
    </div>
  );
}
