import { cn } from "@/lib/utils";

interface SkylineProps {
  className?: string;
}

export function Skyline({ className }: SkylineProps) {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 272C92 250 156 264 232 240C314 214 378 246 466 232C562 216 644 244 744 226C844 208 922 238 1024 220C1132 200 1222 234 1314 216C1364 206 1404 212 1440 206V420H0Z"
        fill="#4B7A63"
        opacity="0.08"
      />

      <g fill="#E5A236" opacity="0.16">
        <rect x="46" y="248" width="54" height="116" rx="2" />
        <rect x="108" y="270" width="42" height="94" rx="2" />
        <rect x="160" y="258" width="62" height="106" rx="2" />
        <rect x="234" y="280" width="36" height="84" rx="2" />
        <rect x="300" y="296" width="122" height="72" rx="2" />
        <path d="M318 296C318 266 404 266 404 296Z" />
        <rect x="308" y="258" width="14" height="44" rx="2" />
        <rect x="398" y="258" width="14" height="44" rx="2" />
        <path d="M306 258L315 246L324 258Z" />
        <path d="M396 258L405 246L414 258Z" />
        <rect x="436" y="286" width="52" height="82" rx="2" />
        <rect x="498" y="262" width="42" height="106" rx="2" />
        <rect x="550" y="278" width="68" height="90" rx="2" />
        <rect x="630" y="252" width="38" height="116" rx="2" />
        <rect x="678" y="270" width="58" height="98" rx="2" />
        <rect x="748" y="284" width="154" height="84" rx="2" />
        <path d="M768 284L780 260L792 284Z" />
        <path d="M858 284L870 260L882 284Z" />
        <rect x="764" y="240" width="16" height="28" rx="1" />
        <rect x="866" y="240" width="16" height="28" rx="1" />
        <path d="M762 240L772 222L782 240Z" />
        <path d="M864 240L874 222L884 240Z" />
        <rect x="916" y="276" width="70" height="92" rx="2" />
        <rect x="996" y="256" width="46" height="112" rx="2" />
        <rect x="1052" y="286" width="62" height="82" rx="2" />
        <rect x="1118" y="300" width="92" height="68" rx="2" />
        <path d="M1128 300C1128 264 1200 264 1200 300Z" />
        <rect x="1210" y="238" width="12" height="130" rx="2" />
        <path d="M1206 238L1216 220L1226 238Z" />
        <rect x="1232" y="286" width="52" height="82" rx="2" />
        <rect x="1294" y="266" width="44" height="102" rx="2" />
        <rect x="1348" y="290" width="70" height="78" rx="2" />
      </g>

      <g fill="#D96B43" opacity="0.14">
        <rect x="0" y="330" width="74" height="90" rx="2" />
        <path d="M0 330L38 306L76 330Z" />
        <rect x="86" y="310" width="62" height="110" rx="2" />
        <path d="M82 310L117 282L152 310Z" />
        <rect x="158" y="336" width="84" height="84" rx="2" />
        <rect x="252" y="318" width="58" height="102" rx="2" />
        <path d="M248 318L281 292L314 318Z" />
        <rect x="320" y="342" width="98" height="78" rx="2" />
        <rect x="428" y="320" width="72" height="100" rx="2" />
        <path d="M424 320L464 294L504 320Z" />
        <rect x="510" y="344" width="82" height="76" rx="2" />
        <rect x="602" y="316" width="60" height="104" rx="2" />
        <path d="M598 316L632 288L666 316Z" />
        <rect x="672" y="338" width="96" height="82" rx="2" />
        <rect x="778" y="322" width="68" height="98" rx="2" />
        <rect x="856" y="346" width="90" height="74" rx="2" />
        <rect x="956" y="320" width="58" height="100" rx="2" />
        <path d="M952 320L985 292L1018 320Z" />
        <rect x="1024" y="338" width="82" height="82" rx="2" />
        <rect x="1116" y="318" width="66" height="102" rx="2" />
        <path d="M1112 318L1149 290L1186 318Z" />
        <rect x="1192" y="344" width="92" height="76" rx="2" />
        <rect x="1294" y="324" width="64" height="96" rx="2" />
        <rect x="1368" y="338" width="72" height="82" rx="2" />
      </g>

      <g fill="#F6EFE6" opacity="0.55">
        <rect x="100" y="326" width="10" height="16" rx="1" />
        <rect x="122" y="326" width="10" height="16" rx="1" />
        <rect x="100" y="356" width="10" height="16" rx="1" />
        <rect x="122" y="356" width="10" height="16" rx="1" />
        <rect x="270" y="334" width="9" height="14" rx="1" />
        <rect x="290" y="334" width="9" height="14" rx="1" />
        <rect x="270" y="362" width="9" height="14" rx="1" />
        <rect x="440" y="338" width="10" height="15" rx="1" />
        <rect x="462" y="338" width="10" height="15" rx="1" />
        <rect x="440" y="366" width="10" height="15" rx="1" />
        <rect x="620" y="332" width="9" height="14" rx="1" />
        <rect x="640" y="332" width="9" height="14" rx="1" />
        <rect x="620" y="360" width="9" height="14" rx="1" />
        <rect x="790" y="340" width="10" height="15" rx="1" />
        <rect x="812" y="340" width="10" height="15" rx="1" />
        <rect x="790" y="368" width="10" height="15" rx="1" />
        <rect x="1038" y="354" width="9" height="14" rx="1" />
        <rect x="1058" y="354" width="9" height="14" rx="1" />
        <rect x="1130" y="336" width="10" height="15" rx="1" />
        <rect x="1152" y="336" width="10" height="15" rx="1" />
        <rect x="1308" y="342" width="9" height="14" rx="1" />
        <rect x="1328" y="342" width="9" height="14" rx="1" />
      </g>

      <g fill="#4B7A63" opacity="0.14">
        <circle cx="212" cy="322" r="26" />
        <rect x="208" y="332" width="8" height="34" rx="3" />
        <circle cx="560" cy="318" r="22" />
        <rect x="557" y="328" width="7" height="32" rx="3" />
        <circle cx="936" cy="322" r="24" />
        <rect x="932" y="332" width="8" height="32" rx="3" />
        <circle cx="1268" cy="320" r="20" />
        <rect x="1265" y="330" width="7" height="30" rx="3" />
      </g>

      <g opacity="0.14">
        <rect x="0" y="376" width="1440" height="44" fill="#3D8387" />
        <path
          d="M0 390C80 382 160 398 240 390C320 382 400 398 480 390C560 382 640 398 720 390C800 382 880 398 960 390C1040 382 1120 398 1200 390C1280 382 1360 398 1440 390"
          fill="none"
          stroke="#245558"
          strokeWidth="1.5"
        />
        <path
          d="M0 404C80 396 160 412 240 404C320 396 400 412 480 404C560 396 640 412 720 404C800 396 880 412 960 404C1040 396 1120 412 1200 404C1280 396 1360 412 1440 404"
          fill="none"
          stroke="#245558"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}
