import { ZEN_COLORS, ZEN_FONTS } from "./tokens";

function BrandMarkPaths() {
  return (
    <>
      <path d="M22 3L41 12.5L22 22L3 12.5L22 3Z" fill={ZEN_COLORS.blue} />
      <path
        d="M5.5 18.5L22 26.8L38.5 18.5"
        stroke={ZEN_COLORS.blueMid}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M5.5 25.8L22 34.1L38.5 25.8"
        stroke={ZEN_COLORS.blueDeep}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  );
}

export function HtmlBrandHeader() {
  return (
    <div
      className="absolute top-[16px] left-[22px] right-[24px] flex items-center justify-between pointer-events-none z-20"
      style={{ color: ZEN_COLORS.blue }}
    >
      <div className="flex items-center gap-[11px]">
        <svg width="42" height="38" viewBox="0 0 44 40" fill="none">
          <BrandMarkPaths />
        </svg>
        <span className="font-black tracking-[0.02em] text-[22px]">FUTURE FULLSTACK</span>
      </div>
      <span className="font-semibold text-[20px] tracking-[-0.01em]">futurefullstack.com</span>
    </div>
  );
}

export function SvgBrandHeader() {
  return (
    <g>
      <g transform="translate(18, 12) scale(0.76)">
        <BrandMarkPaths />
      </g>
      <text
        x={60}
        y={33}
        fill={ZEN_COLORS.blue}
        fontFamily={ZEN_FONTS.ui}
        fontWeight={900}
        fontSize={17}
        letterSpacing="0.02em"
      >
        FUTURE FULLSTACK
      </text>
      <text
        x={1258}
        y={32}
        textAnchor="end"
        fill={ZEN_COLORS.blue}
        fontFamily={ZEN_FONTS.ui}
        fontWeight={600}
        fontSize={16}
        letterSpacing="-0.01em"
      >
        futurefullstack.com
      </text>
    </g>
  );
}
