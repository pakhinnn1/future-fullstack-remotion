import { useCurrentFrame, useVideoConfig } from "remotion";
import { ZEN_VIDEO } from "../../zen/tokens";
import { HJW_GEAR_DEG_PER_SEC } from "./data";
import type { GearAssemblyConfig } from "./data";
import { HJW_COLORS, HJW_TEXT_STYLES } from "./tokens";

export const HJW_MARKER_INK_ID = "hjw-marker-ink";

export const HJW_DEF_IDS = {
  logo: "hjw-def-ff-logo",
  angola: "hjw-def-angola",
  worldleChrome: "hjw-def-worldle-chrome",
  recipeCard: "hjw-def-recipe-card",
  kitchen: "hjw-def-kitchen",
  juiceCup: "hjw-def-juice-cup",
  scriptSheet: "hjw-def-script-sheet",
} as const;

export function MarkerInkFilter() {
  return (
    <filter
      id={HJW_MARKER_INK_ID}
      filterUnits="userSpaceOnUse"
      x={0}
      y={0}
      width={ZEN_VIDEO.width}
      height={ZEN_VIDEO.height}
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency={0.035}
        numOctaves={2}
        seed={7}
        result="noise"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="noise"
        scale={0.85}
        xChannelSelector="R"
        yChannelSelector="G"
      />
    </filter>
  );
}

function LogoDef() {
  return (
    <g id={HJW_DEF_IDS.logo}>
      <path
        d="M 10 27.5 L 28 36 L 46 27.5 L 42.2 25.7 L 28 32.4 L 13.8 25.7 Z"
        fill="#3494f0"
        stroke="#3494f0"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d="M 10 21.2 L 28 29.7 L 46 21.2 L 42.2 19.4 L 28 26.1 L 13.8 19.4 Z"
        fill="#3494f0"
        stroke="#3494f0"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d="M 28 6.5 L 46 15 L 28 23.5 L 10 15 Z"
        fill="#3494f0"
        stroke="#3494f0"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
    </g>
  );
}

function AngolaDef() {
  return (
    <path
      id={HJW_DEF_IDS.angola}
      d="M -38 -84 L -31 -88 L -28 -81 L -36 -77 Z M -37 -71 L -15 -72 L -11 -64 L 16 -64 L 19 -51 L 41 -51 L 40 -26 L 45 -22 L 45 -9 L 61 -9 L 61 16 L 44 16 L 48 68 L 54 77 L 28 77 L 19 82 L -10 77 L -32 76 L -48 79 L -52 67 L -43 38 L -42 15 L -29 -13 L -32 -37 L -39 -57 Z"
      fill="#ffffff"
      stroke="#5e3fe1"
      strokeWidth={2.4}
      strokeLinejoin="round"
    />
  );
}

function WorldleChromeDef() {
  return (
    <g id={HJW_DEF_IDS.worldleChrome}>
      <circle cx={24} cy={18} r={4.5} fill="#5e3fe1" />
      <path d="M 16 30 C 16 24.5, 32 24.5, 32 30 Z" fill="#5e3fe1" />
      <text x={45} y={27} fontSize={21} fill="#5e3fe1" {...HJW_TEXT_STYLES.hand}>
        ?
      </text>
      <circle cx={110} cy={21} r={11} fill="#efe8ff" stroke="#5e3fe1" strokeWidth={2} />
      <path
        d="M 103 15 C 107 15, 108 19, 105 22 C 103 25, 107 28, 111 29 M 114 12 C 116 16, 119 18, 117 23"
        fill="none"
        stroke="#5e3fe1"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <text
        x={128}
        y={28}
        fontSize={23}
        fill="#5e3fe1"
        {...HJW_TEXT_STYLES.hand}
        letterSpacing={0.8}
      >
        WORLDLE
      </text>
      <rect
        x={268}
        y={15}
        width={20}
        height={12}
        rx={4}
        fill="none"
        stroke="#5e3fe1"
        strokeWidth={1.8}
      />
      <line x1={273} y1={18} x2={273} y2={24} stroke="#5e3fe1" strokeWidth={1.6} />
      <line x1={270} y1={21} x2={276} y2={21} stroke="#5e3fe1" strokeWidth={1.6} />
      <circle cx={283} cy={19.5} r={1.2} fill="#5e3fe1" />
      <circle cx={285.5} cy={22.5} r={1.2} fill="#5e3fe1" />
      <rect
        x={296}
        y={14}
        width={15}
        height={14}
        rx={2.5}
        fill="none"
        stroke="#5e3fe1"
        strokeWidth={1.8}
      />
      <polyline
        points="299,24 302,19 305,22 308,17"
        fill="none"
        stroke="#5e3fe1"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={324} cy={21} r={4.5} fill="none" stroke="#5e3fe1" strokeWidth={1.8} />
      <circle cx={324} cy={21} r={1.6} fill="#5e3fe1" />
      <path
        d="M324 13.5 v2 M324 26.5 v2 M316.5 21 h2 M329.5 21 h2 M318.7 15.7 l1.4 1.4 M327.9 24.9 l1.4 1.4 M329.3 15.7 l-1.4 1.4 M320.1 24.9 l-1.4 1.4"
        stroke="#5e3fe1"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      <line
        x1={12}
        y1={39}
        x2={348}
        y2={39}
        stroke="#5e3fe1"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </g>
  );
}

function RecipeCardDef() {
  return (
    <g id={HJW_DEF_IDS.recipeCard}>
      <rect
        x={0}
        y={0}
        width={164}
        height={244}
        rx={5}
        fill="#9c7ef5"
        stroke="#6c49f0"
        strokeWidth={3}
      />
      <rect
        x={6}
        y={6}
        width={152}
        height={78}
        rx={2}
        fill="#dccdfd"
        stroke="#5e3fe1"
        strokeWidth={1.6}
      />
      <text
        x={82}
        y={21}
        textAnchor="middle"
        fontSize={12.5}
        fill="#3b289e"
        {...HJW_TEXT_STYLES.hand}
      >
        BREKKIE TO GO-GO
      </text>
      <g
        stroke="#4830b8"
        strokeWidth={1.4}
        fill="#ece3ff"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ellipse cx={80} cy={44} rx={28} ry={10} fill="#e5d8fe" />
        <path d="M 52 44 C 54 60, 106 60, 108 44" fill="#d3c0fc" />
        <path
          d="M62 43 h2 M68 41 h2 M75 44 h2 M82 40 h2 M89 43 h2 M73 47 h2 M85 46 h2"
          strokeWidth={1.5}
        />
        <path d="M 34 48 C 31 43, 36 38, 41 40 C 44 36, 51 38, 51 44" fill="#d6c4fc" />
        <circle cx={31} cy={56} r={8} fill="#e9dffe" />
        <path d="M 31 47 C 31 45, 33 44, 34 44" fill="none" />
        <rect x={38} y={54} width={10} height={12} rx={1.5} fill="#cbb5fb" />
        <circle cx={56} cy={61} r={8.5} fill="#f3edff" />
        <circle cx={56} cy={61} r={2} fill="#4830b8" />
        <path d="M 76 58 C 88 61, 102 55, 108 44 C 105 58, 91 66, 75 63 Z" fill="#f3edff" />
        <path d="M 78 63 C 91 67, 105 61, 111 49 C 109 64, 93 72, 77 68 Z" fill="#e8dcfe" />
        <path d="M 81 68 C 94 72, 106 67, 112 56 C 109 70, 95 76, 80 72 Z" fill="#dccdfd" />
        <polygon points="119,43 135,43 132,68 122,68" fill="#cbb5fb" />
        <ellipse cx={127} cy={43} rx={9} ry={2.6} fill="#f3edff" />
        <line x1={128} y1={42} x2={132} y2={33} strokeWidth={2} />
      </g>

      <rect
        x={6}
        y={89}
        width={71}
        height={74}
        rx={2}
        fill="#dccdfd"
        stroke="#5e3fe1"
        strokeWidth={1.5}
      />
      <text x={11} y={103} fontSize={9.5} fill="#3b289e" {...HJW_TEXT_STYLES.hand}>
        INGREDIENTS
      </text>
      <g stroke="#4830b8" strokeWidth={1.5} strokeLinecap="round">
        <line x1={15} y1={113} x2={36} y2={113} />
        <line x1={44} y1={113} x2={62} y2={113} />
        <line x1={15} y1={120} x2={29} y2={120} />
        <line x1={36} y1={120} x2={54} y2={120} />
        <line x1={15} y1={127} x2={40} y2={127} />
        <line x1={15} y1={134} x2={27} y2={134} />
        <line x1={15} y1={141} x2={46} y2={141} />
        <line x1={15} y1={148} x2={35} y2={148} />
      </g>

      <rect
        x={6}
        y={168}
        width={71}
        height={70}
        rx={2}
        fill="#dccdfd"
        stroke="#5e3fe1"
        strokeWidth={1.5}
      />
      <text x={11} y={182} fontSize={9.5} fill="#3b289e" {...HJW_TEXT_STYLES.hand}>
        EQUIPMENT
      </text>
      <g stroke="#4830b8" strokeWidth={1.5} strokeLinecap="round" strokeDasharray="5 4">
        <line x1={15} y1={193} x2={64} y2={193} />
        <line x1={15} y1={201} x2={60} y2={201} />
        <line x1={15} y1={209} x2={66} y2={209} />
        <line x1={15} y1={217} x2={58} y2={217} />
        <line x1={15} y1={225} x2={52} y2={225} />
      </g>

      <rect
        x={82}
        y={89}
        width={76}
        height={149}
        rx={2}
        fill="#dccdfd"
        stroke="#5e3fe1"
        strokeWidth={1.5}
      />
      <text x={88} y={103} fontSize={9.5} fill="#3b289e" {...HJW_TEXT_STYLES.hand}>
        INSTRUCTIONS
      </text>
      <g stroke="#4830b8" strokeWidth={1.5} strokeLinecap="round">
        <line x1={90} y1={114} x2={147} y2={114} />
        <line x1={90} y1={122} x2={142} y2={122} />
        <line x1={90} y1={130} x2={150} y2={130} />
        <line x1={90} y1={138} x2={136} y2={138} />
        <line x1={90} y1={146} x2={148} y2={146} />
        <line x1={90} y1={154} x2={128} y2={154} />
        <line x1={90} y1={164} x2={149} y2={164} />
        <line x1={90} y1={172} x2={141} y2={172} />
        <line x1={90} y1={180} x2={146} y2={180} />
        <line x1={90} y1={188} x2={133} y2={188} />
        <line x1={90} y1={196} x2={148} y2={196} />
        <line x1={90} y1={204} x2={140} y2={204} />
        <line x1={90} y1={212} x2={145} y2={212} />
        <line x1={90} y1={220} x2={126} y2={220} />
      </g>
    </g>
  );
}

function KitchenDef() {
  return (
    <g id={HJW_DEF_IDS.kitchen}>
      <g stroke="#3b289e" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
        <path d="M 55 44 L 28 54 L 42 114 L 65 110" fill="none" stroke="#dccdfd" strokeWidth={9} />
        <path
          d="M 55 44 L 28 54 L 42 114 L 65 110"
          fill="none"
          stroke="#3b289e"
          strokeWidth={2.4}
        />
        <polygon points="48,32 122,32 132,37 123,46 109,116 64,116" fill="#efe8ff" />
        <line x1={69} y1={36} x2={74} y2={112} stroke="#5e3fe1" strokeWidth={2} />
        <line x1={86} y1={36} x2={86} y2={112} stroke="#5e3fe1" strokeWidth={2} />
        <line x1={104} y1={36} x2={98} y2={112} stroke="#5e3fe1" strokeWidth={2} />
        <rect x={46} y={21} width={76} height={11} rx={3} fill="#7c5bf2" />
        <rect x={58} y={13} width={52} height={8} rx={2.5} fill="#9c7ef5" />
        <polygon points="62,116 111,116 120,152 53,152" fill="#9c7ef5" />
        <line x1={60} y1={124} x2={113} y2={124} stroke="#3b289e" strokeWidth={2} />
      </g>

      <g stroke="#3b289e" strokeWidth={2.2} strokeLinejoin="round">
        <rect x={18} y={123} width={30} height={29} rx={3} fill="#8b6bf0" />
        <rect x={20} y={118} width={26} height={6} rx={2} fill="#cbb5fb" />
        <text
          x={33}
          y={142}
          textAnchor="middle"
          fontSize={8}
          fill="#efe8ff"
          stroke="none"
          {...HJW_TEXT_STYLES.hand}
        >
          SUGAR
        </text>
      </g>

      <g stroke="#3b289e" strokeWidth={2.2} strokeLinejoin="round">
        <path
          d="M 110 132 C 106 116, 122 104, 136 110 C 146 101, 166 108, 165 124 C 175 127, 174 144, 162 149 L 112 149 Z"
          fill="#9c7ef5"
        />
        <path
          d="M 176 136 C 176 122, 181 114, 180 107 C 186 114, 194 123, 193 138 Z"
          fill="#dccdfd"
        />
      </g>

      <g stroke="#3b289e" strokeWidth={2.2} strokeLinejoin="round">
        <path
          d="M 225 136 C 252 135, 276 122, 290 98 C 292 117, 274 142, 232 146 Z"
          fill="#efe8ff"
        />
        <path
          d="M 230 144 C 258 144, 283 131, 293 105 C 296 128, 278 151, 235 152 Z"
          fill="#dccdfd"
        />
        <path
          d="M 220 128 C 246 127, 270 116, 287 95 C 284 111, 265 131, 226 136 Z"
          fill="#f5f0ff"
        />
      </g>

      <g stroke="#3b289e" strokeWidth={2.2} strokeLinejoin="round">
        <circle cx={236} cy={136} r={17} fill="#cbb5fb" />
        <circle cx={232} cy={131} r={1} fill="#3b289e" stroke="none" />
        <circle cx={241} cy={135} r={1} fill="#3b289e" stroke="none" />
        <circle cx={236} cy={143} r={1} fill="#3b289e" stroke="none" />
        <circle cx={244} cy={128} r={1} fill="#3b289e" stroke="none" />
        <path
          d="M 207 122 C 197 119, 188 128, 190 140 C 192 150, 202 153, 207 151 C 212 153, 222 150, 224 140 C 226 128, 217 119, 207 122 Z"
          fill="#9c7ef5"
        />
        <path
          d="M 207 122 C 207 116, 210 113, 213 112"
          fill="none"
          stroke="#3b289e"
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      </g>

      <rect
        x={2}
        y={152}
        width={296}
        height={15}
        rx={2.5}
        fill="#9c7ef5"
        stroke="#5e3fe1"
        strokeWidth={3}
      />
      <rect
        x={16}
        y={167}
        width={268}
        height={64}
        rx={2}
        fill="#9c7ef5"
        stroke="#5e3fe1"
        strokeWidth={3}
      />
      <line x1={18} y1={170} x2={282} y2={170} stroke="#3b289e" strokeWidth={3} />

      <g stroke="#3b289e" strokeWidth={2.1} strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M 68 150 C 92 142, 128 139, 145 141 L 145 153 C 126 154, 92 154, 68 150 Z"
          fill="#cbb5fb"
        />
        <line x1={92} y1={145} x2={92} y2={149} strokeWidth={1.5} />
        <line x1={110} y1={143} x2={110} y2={148} strokeWidth={1.5} />
        <line x1={127} y1={142} x2={127} y2={149} strokeWidth={1.5} />
        <path
          d="M 144 145 C 142 135, 154 128, 162 134 C 170 128, 182 136, 178 146 C 184 153, 176 164, 166 161 C 160 168, 146 165, 146 155 Z"
          fill="#8b6bf0"
        />
      </g>
    </g>
  );
}

function JuiceCupDef() {
  return (
    <g id={HJW_DEF_IDS.juiceCup}>
      <path
        d="M 14 58 L 112 58 L 98 198 C 97 206, 29 206, 28 198 Z"
        fill="#9c7ef5"
        stroke="#4830b8"
        strokeWidth={2.8}
        strokeLinejoin="round"
      />
      <path d="M 15 60 L 111 60 L 109 73 C 85 77, 41 77, 17 73 Z" fill="#cbb5fb" />
      <path
        d="M 27 184 C 48 189, 78 189, 99 184 L 98 198 C 97 205, 29 205, 28 198 Z"
        fill="#8b6bf0"
      />
      <g fill="#3b289e">
        <circle cx={38} cy={92} r={1.7} />
        <circle cx={65} cy={86} r={1.4} />
        <circle cx={88} cy={96} r={1.8} />
        <circle cx={49} cy={112} r={1.5} />
        <circle cx={76} cy={116} r={2} />
        <circle cx={34} cy={130} r={1.5} />
        <circle cx={60} cy={136} r={1.7} />
        <circle cx={86} cy={134} r={1.4} />
        <circle cx={44} cy={156} r={1.9} />
        <circle cx={72} cy={154} r={1.5} />
        <circle cx={56} cy={172} r={1.8} />
        <circle cx={83} cy={169} r={1.6} />
        <circle cx={42} cy={193} r={1.5} />
        <circle cx={68} cy={195} r={1.7} />
      </g>
      <ellipse cx={63} cy={56} rx={55} ry={11} fill="#dccdfd" stroke="#4830b8" strokeWidth={2.6} />
      <ellipse cx={63} cy={50} rx={52} ry={10} fill="#f3edff" stroke="#4830b8" strokeWidth={2.6} />
      <ellipse cx={63} cy={49} rx={36} ry={6} fill="none" stroke="#5e3fe1" strokeWidth={1.8} />
      <polygon
        points="56,50 67,50 86,2 75,0"
        fill="#7c5bf2"
        stroke="#3b289e"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d="M 52 50 C 58 53, 68 53, 73 50"
        fill="none"
        stroke="#4830b8"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </g>
  );
}

function ScriptSheetDef() {
  return (
    <g id={HJW_DEF_IDS.scriptSheet}>
      <rect
        x={0}
        y={0}
        width={286}
        height={198}
        rx={4}
        fill="#dccdfd"
        stroke="#5e3fe1"
        strokeWidth={3}
      />
      <g
        fill="none"
        stroke="#3b289e"
        strokeWidth={1.9}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M 16 16 c 8 -3, 14 3, 22 0 c 10 -3, 18 3, 28 0 c 12 -2, 24 2, 36 0 c 14 -3, 26 3, 40 0 c 10 -2, 22 2, 32 0 m 6 -3 l 3 3 l -3 4" />
        <path d="M 28 27 c 10 -2, 20 2, 32 0 c 14 -2, 28 2, 44 0 c 14 -2, 26 2, 38 0" />
        <path d="M 28 37 c 12 -2, 26 2, 40 0 c 16 -2, 32 2, 48 0 c 12 -2, 20 2, 28 0" />
        <path d="M 28 47 c 14 -2, 28 2, 42 0 c 14 -2, 28 2, 44 0 c 10 -2, 18 2, 26 0" />
        <path d="M 28 57 c 8 -2, 18 2, 26 0" />
        <line x1={34} y1={63} x2={34} y2={91} stroke="#8a74e8" strokeWidth={1.2} />
        <path d="M 42 67 c 16 -2, 32 2, 48 0 c 18 -2, 36 2, 54 0 c 12 -2, 22 2, 32 0" />
        <path d="M 42 77 c 18 -2, 38 2, 58 0 c 22 -2, 44 2, 66 0 c 16 -2, 32 2, 46 0" />
        <path d="M 42 87 c 14 -2, 30 2, 46 0 c 16 -2, 32 2, 48 0" />
        <path d="M 28 98 c 16 -2, 34 2, 52 0 c 20 -2, 40 2, 60 0 c 16 -2, 30 2, 44 0" />
        <path d="M 28 108 c 12 -2, 24 2, 38 0" />
        <path d="M 17 115 l -3 3 l 3 4" />
        <path d="M 16 135 c 10 -3, 20 3, 32 0 c 16 -3, 32 3, 48 0 c 16 -2, 32 2, 48 0 m 6 -3 l 3 3 l -3 4" />
        <path d="M 28 145 c 12 -2, 26 2, 40 0 c 12 -2, 24 2, 36 0" />
        <path d="M 28 154 c 14 -2, 28 2, 42 0 c 12 -2, 22 2, 34 0" />
        <path d="M 28 163 c 16 -2, 34 2, 52 0 c 18 -2, 36 2, 54 0 m 5 -2 l 2 3 l -2 3" />
        <path d="M 40 172 c 14 -2, 30 2, 46 0 c 12 -2, 24 2, 36 0" />
        <path d="M 28 180 l 2 3 l -2 3 m 6 -2 c 8 -2, 16 2, 22 0" />
        <path d="M 40 188 c 14 -2, 28 2, 44 0 c 10 -2, 20 2, 30 0" />
      </g>
    </g>
  );
}

export function HjwDefs() {
  return (
    <>
      <MarkerInkFilter />
      <LogoDef />
      <AngolaDef />
      <WorldleChromeDef />
      <RecipeCardDef />
      <KitchenDef />
      <JuiceCupDef />
      <ScriptSheetDef />
    </>
  );
}

export function HjwBrandHeader() {
  return (
    <g>
      <use href={`#${HJW_DEF_IDS.logo}`} x={2} y={4} />
      <text
        x={56}
        y={30}
        fontSize={20}
        fill={HJW_COLORS.blue}
        {...HJW_TEXT_STYLES.brand}
        letterSpacing={0.3}
      >
        FUTURE FULLSTACK
      </text>
      <text
        x={1264}
        y={28}
        textAnchor="end"
        fontSize={20}
        fill={HJW_COLORS.blue}
        {...HJW_TEXT_STYLES.brand}
      >
        futurefullstack.com
      </text>
    </g>
  );
}

export function buildGearPath(teeth: number, outerR: number, rootR: number): string {
  const step = (Math.PI * 2) / teeth;
  const d: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const a0 = i * step;
    const a1 = a0 + step * 0.16;
    const a2 = a0 + step * 0.3;
    const a3 = a0 + step * 0.56;
    const a4 = a0 + step * 0.7;
    const pts: readonly (readonly [number, number])[] = [
      [rootR * Math.cos(a0), rootR * Math.sin(a0)],
      [rootR * Math.cos(a1), rootR * Math.sin(a1)],
      [outerR * Math.cos(a2), outerR * Math.sin(a2)],
      [outerR * Math.cos(a3), outerR * Math.sin(a3)],
      [rootR * Math.cos(a4), rootR * Math.sin(a4)],
    ];
    for (const [j, [x, y]] of pts.entries()) {
      const cmd = i === 0 && j === 0 ? "M" : "L";
      d.push(`${cmd}${x.toFixed(2)} ${y.toFixed(2)}`);
    }
  }
  d.push("Z");
  return d.join(" ");
}

interface GearAssemblyViewProps {
  readonly config: GearAssemblyConfig;
  readonly baseAngleDeg: number;
}

function GearAssemblyView({ config, baseAngleDeg }: GearAssemblyViewProps) {
  return (
    <>
      {config.gears.map((gear) => (
        <g
          key={`${gear.cx}-${gear.cy}-${gear.teeth}`}
          transform={`translate(${gear.cx}, ${gear.cy})`}
        >
          <g transform={`rotate(${(baseAngleDeg * gear.ratio + gear.phaseDeg).toFixed(2)})`}>
            <path
              d={buildGearPath(gear.teeth, gear.outerR, gear.rootR)}
              fill={config.fill}
              stroke={config.stroke}
              strokeWidth={config.strokeWidth}
              strokeLinejoin="round"
            />
            <circle
              cx={0}
              cy={0}
              r={gear.ringR}
              fill={config.innerFill}
              stroke={config.stroke}
              strokeWidth={config.strokeWidth}
            />
            <circle
              cx={0}
              cy={0}
              r={gear.hubR}
              fill={config.hubFill}
              stroke={config.stroke}
              strokeWidth={config.strokeWidth}
            />
          </g>
        </g>
      ))}
    </>
  );
}

interface GearAssemblyProps {
  readonly config: GearAssemblyConfig;
}

export function StaticGearAssembly({ config }: GearAssemblyProps) {
  return <GearAssemblyView config={config} baseAngleDeg={0} />;
}

export function AnimatedGearAssembly({ config }: GearAssemblyProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const baseAngleDeg = (frame * (HJW_GEAR_DEG_PER_SEC / fps)) % 3600;
  return <GearAssemblyView config={config} baseAngleDeg={baseAngleDeg} />;
}
