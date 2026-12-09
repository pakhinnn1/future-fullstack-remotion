import { Sequence, useCurrentFrame } from "remotion";
import { EASE_OUT, progressAt } from "../../../zen/motion";
import { ZEN_FONTS } from "../../../zen/tokens";
import { FEATURED_TIMELINE_MILESTONE, TIMELINE_DATA, TIMELINE_DECADES } from "../data";
import type { MilestoneDecoration } from "../data";
import {
  AnimDrawLine,
  AnimDrawPath,
  AnimFade,
  AnimPop,
  AnimRise,
  Css3Badge,
  Html5Badge,
  JsBadge,
} from "../svgPrimitives";

const BROWSER_SPLIT_FRAME = 120;
const BROWSER_FADE_FRAMES = 10;

function renderMilestoneBadge(decoration: MilestoneDecoration, x: number, delaySec: number) {
  switch (decoration.kind) {
    case "badge": {
      switch (decoration.tech) {
        case "html":
          return (
            <AnimPop delaySec={delaySec} cx={x} cy={305}>
              <Html5Badge x={x} y={305} scale={0.55} />
            </AnimPop>
          );
        case "css":
          return (
            <AnimPop delaySec={delaySec} cx={x} cy={305}>
              <Css3Badge x={x} y={305} scale={0.55} />
            </AnimPop>
          );
        case "js":
          return (
            <AnimPop delaySec={delaySec} cx={x} cy={305}>
              <JsBadge x={x} y={305} scale={0.55} />
            </AnimPop>
          );
        default: {
          const _exhaustiveTech: never = decoration.tech;
          return _exhaustiveTech;
        }
      }
    }
    case "frameworks":
    case "none":
      return null;
    default: {
      const _exhaustiveDecoration: never = decoration;
      return _exhaustiveDecoration;
    }
  }
}

export function IntroScene() {
  return (
    <g>
      <AnimRise delaySec={0}>
        <text x={640} y={96} textAnchor="middle" className="hand-title" fontSize={52}>
          WHAT IS JAVASCRIPT?
        </text>
      </AnimRise>
      <AnimRise delaySec={0.14}>
        <text x={640} y={160} textAnchor="middle" className="hand-sub" fontSize={27}>
          A PROGRAMMING LANGUAGE ENABLING DYNAMIC
        </text>
      </AnimRise>
      <AnimRise delaySec={0.22}>
        <text x={640} y={196} textAnchor="middle" className="hand-sub" fontSize={27}>
          INTERACTION AND MANIPULATION OF WEBPAGE CONTENT
        </text>
      </AnimRise>

      <AnimPop delaySec={0.55} cx={718} cy={405}>
        <circle cx={718} cy={405} r={106} fill="#4AA8F8" />
        <Css3Badge x={718} y={408} scale={1.25} />
      </AnimPop>

      <AnimPop delaySec={0.9} cx={628} cy={542}>
        <circle cx={628} cy={542} r={106} fill="#66D97A" />
        <JsBadge x={626} y={542} scale={1.25} />
      </AnimPop>

      <AnimPop delaySec={0.35} cx={536} cy={408}>
        <circle cx={536} cy={408} r={106} fill="#9A72F8" />
        <Html5Badge x={536} y={408} scale={1.25} />
      </AnimPop>

      <g>
        <AnimPop delaySec={0.65} cx={330} cy={340}>
          <text
            x={330}
            y={348}
            textAnchor="middle"
            className="hand-label"
            fill="#9A72F8"
            fontSize={26}
          >
            CONTENT
          </text>
        </AnimPop>
        <AnimDrawPath
          d="M335,368 Q340,425 408,426"
          stroke="#9A72F8"
          strokeWidth={5.5}
          strokeLinecap="round"
          filter="url(#sketch)"
          length={140}
          delaySec={0.72}
          durationSec={0.45}
        />
        <AnimFade delaySec={1.05}>
          <path
            d="M398,417 L411,426 L399,435"
            fill="none"
            stroke="#9A72F8"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </AnimFade>
      </g>

      <g>
        <AnimPop delaySec={0.88} cx={945} cy={338}>
          <text
            x={945}
            y={346}
            textAnchor="middle"
            className="hand-label"
            fill="#4AA8F8"
            fontSize={26}
          >
            VISUAL
          </text>
        </AnimPop>
        <AnimPop delaySec={0.94} cx={945} cy={368}>
          <text
            x={945}
            y={376}
            textAnchor="middle"
            className="hand-label"
            fill="#4AA8F8"
            fontSize={26}
          >
            STYLING
          </text>
        </AnimPop>
        <AnimDrawPath
          d="M922,390 Q898,442 842,440"
          stroke="#4AA8F8"
          strokeWidth={5.5}
          strokeLinecap="round"
          filter="url(#sketch)"
          length={140}
          delaySec={0.98}
          durationSec={0.45}
        />
        <AnimFade delaySec={1.3}>
          <path
            d="M852,430 L839,440 L852,449"
            fill="none"
            stroke="#4AA8F8"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </AnimFade>
      </g>

      <g>
        <AnimPop delaySec={1.2} cx={905} cy={614}>
          <text
            x={905}
            y={622}
            textAnchor="middle"
            className="hand-label"
            fill="#66D97A"
            fontSize={26}
          >
            INTERACTIVITY
          </text>
        </AnimPop>
        <AnimDrawPath
          d="M812,596 Q792,566 746,568"
          stroke="#66D97A"
          strokeWidth={5.5}
          strokeLinecap="round"
          filter="url(#sketch)"
          length={110}
          delaySec={1.25}
          durationSec={0.42}
        />
        <AnimFade delaySec={1.58}>
          <path
            d="M756,559 L744,568 L756,578"
            fill="none"
            stroke="#66D97A"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </AnimFade>
      </g>
    </g>
  );
}

export function TimelineScene() {
  const activeItem = FEATURED_TIMELINE_MILESTONE;
  return (
    <g>
      <AnimRise delaySec={0}>
        <text x={640} y={88} textAnchor="middle" className="hand-title" fontSize={50}>
          EVOLUTION OF THE WEB
        </text>
      </AnimRise>
      <AnimRise delaySec={0.12}>
        <text x={640} y={144} textAnchor="middle" className="hand-sub" fontSize={24}>
          HTML, CSS, AND JAVASCRIPT EMERGED AT DIFFERENT
        </text>
      </AnimRise>
      <AnimRise delaySec={0.18}>
        <text x={640} y={176} textAnchor="middle" className="hand-sub" fontSize={24}>
          TIMES TO MEET THE WEB&apos;S EVOLVING NEEDS
        </text>
      </AnimRise>

      <AnimDrawLine
        x1={65}
        y1={395}
        x2={1200}
        y2={395}
        stroke="#858E96"
        strokeWidth={5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={1150}
        delaySec={0.25}
        durationSec={0.75}
      />
      <AnimFade delaySec={0.9}>
        <polygon points="1195,385 1218,395 1195,405" fill="#858E96" />
      </AnimFade>

      {TIMELINE_DECADES.map((decade, idx) => (
        <AnimFade key={decade.year} delaySec={0.4 + idx * 0.1}>
          <line
            x1={decade.x}
            y1={378}
            x2={decade.x}
            y2={412}
            stroke="#858E96"
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <text
            x={decade.x}
            y={440}
            textAnchor="middle"
            className="hand-label"
            fill="#858E96"
            fontSize={22}
          >
            {decade.year}
          </text>
        </AnimFade>
      ))}

      {TIMELINE_DATA.map((milestone, idx) => {
        const delay = 0.55 + idx * 0.14;
        const isSelected = milestone.year === activeItem.year;
        return (
          <g key={milestone.year}>
            <AnimPop delaySec={delay} cx={milestone.x} cy={395}>
              <line
                x1={milestone.x}
                y1={374}
                x2={milestone.x}
                y2={416}
                stroke={milestone.color}
                strokeWidth={isSelected ? 7 : 5}
                strokeLinecap="round"
              />
              {isSelected ? (
                <circle
                  cx={milestone.x}
                  cy={395}
                  r={9}
                  fill={milestone.color}
                  stroke="#1A1A1A"
                  strokeWidth={3}
                />
              ) : null}
            </AnimPop>
            <AnimPop delaySec={delay + 0.05} cx={milestone.x} cy={355}>
              <text
                x={milestone.x}
                y={362}
                textAnchor="middle"
                className="hand-label"
                fill={milestone.color}
                fontSize={isSelected ? 23 : 19}
              >
                {milestone.year}
              </text>
            </AnimPop>
            {renderMilestoneBadge(milestone.decoration, milestone.x, delay + 0.08)}
          </g>
        );
      })}

      <AnimRise delaySec={1.45}>
        <path
          d={`M${activeItem.x},425 L${activeItem.x},462`}
          stroke={activeItem.color}
          strokeWidth={3}
          strokeDasharray="5 5"
          opacity={0.7}
        />
        <rect
          x={260}
          y={466}
          width={760}
          height={106}
          rx={16}
          fill="#212126"
          stroke={activeItem.color}
          strokeWidth={3}
          filter="url(#sketch)"
        />
        <text
          x={640}
          y={498}
          textAnchor="middle"
          className="hand-label"
          fill={activeItem.color}
          fontSize={22}
        >
          {`${activeItem.year} — ${activeItem.tech.toUpperCase()}`}
        </text>
        {activeItem.label.map((line, index) => (
          <text
            key={line}
            x={640}
            y={525 + index * 21}
            textAnchor="middle"
            className="hand-label"
            fill="#F3F4F6"
            fontSize={16}
          >
            {line}
          </text>
        ))}
        <g transform="translate(945, 518)">
          <circle cx={-48} cy={0} r={4} fill="#61DAFB" />
          <ellipse cx={-48} cy={0} rx={16} ry={6} fill="none" stroke="#61DAFB" strokeWidth={2} />
          <ellipse
            cx={-48}
            cy={0}
            rx={16}
            ry={6}
            fill="none"
            stroke="#61DAFB"
            strokeWidth={2}
            transform="rotate(60 -48 0)"
          />
          <ellipse
            cx={-48}
            cy={0}
            rx={16}
            ry={6}
            fill="none"
            stroke="#61DAFB"
            strokeWidth={2}
            transform="rotate(-60 -48 0)"
          />
          <polygon
            points="0,-16 14,-10 12,10 0,17 -12,10 -14,-10"
            fill="#66D97A"
            stroke="#2D9E45"
            strokeWidth={2}
          />
          <text
            x={0}
            y={6}
            textAnchor="middle"
            fontFamily={ZEN_FONTS.ui}
            fontWeight={900}
            fontSize={16}
            fill="#FFFFFF"
          >
            A
          </text>
          <polygon points="32,-14 64,-14 48,16" fill="#66D97A" />
          <polygon points="38,-14 58,-14 48,5" fill="#2E4C3B" />
        </g>
      </AnimRise>

      <AnimDrawLine
        x1={150}
        y1={606}
        x2={1115}
        y2={606}
        stroke="#F45454"
        strokeWidth={5}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={980}
        delaySec={1.25}
        durationSec={0.85}
      />
      <AnimFade delaySec={2.0}>
        <path
          d="M1102,594 L1120,606 L1102,618"
          fill="none"
          stroke="#F45454"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </AnimFade>
      <AnimFade delaySec={1.65}>
        <text
          x={640}
          y={638}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={18}
        >
          NEW RELEASES HAVE CONTINUOUSLY ENHANCED WEB STRUCTURE, STYLE AND FUNCTIONALITY
        </text>
      </AnimFade>
    </g>
  );
}

function TextBrowserView() {
  const frame = useCurrentFrame();
  const exitOpacity =
    1 - progressAt(frame, BROWSER_SPLIT_FRAME - BROWSER_FADE_FRAMES, BROWSER_FADE_FRAMES, EASE_OUT);

  return (
    <g opacity={exitOpacity}>
      <AnimRise delaySec={0.12}>
        <text
          x={190}
          y={218}
          textAnchor="middle"
          className="hand-label"
          fill="#9A72F8"
          fontSize={28}
        >
          TEXT-BASED (1991)
        </text>
      </AnimRise>

      <AnimPop delaySec={0.22} cx={198} cy={389}>
        <g transform="translate(80, 265)">
          <rect
            x={20}
            y={0}
            width={195}
            height={165}
            rx={14}
            fill="#DCD0FF"
            stroke="#7B52E8"
            strokeWidth={5}
          />
          <rect
            x={40}
            y={22}
            width={155}
            height={112}
            rx={6}
            fill="#B59AF8"
            stroke="#7B52E8"
            strokeWidth={4}
          />
          <line
            x1={54}
            y1={45}
            x2={142}
            y2={45}
            stroke="#EDE5FF"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={54}
            y1={62}
            x2={168}
            y2={62}
            stroke="#EDE5FF"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={54}
            y1={79}
            x2={118}
            y2={79}
            stroke="#EDE5FF"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={54}
            y1={112}
            x2={178}
            y2={112}
            stroke="#F45454"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <rect
            x={65}
            y={165}
            width={105}
            height={22}
            fill="#C4B0FA"
            stroke="#7B52E8"
            strokeWidth={4}
          />
          <polygon
            points="10,192 225,192 250,248 -15,248"
            fill="#DCD0FF"
            stroke="#7B52E8"
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <line
            x1={15}
            y1={210}
            x2={220}
            y2={210}
            stroke="#7B52E8"
            strokeWidth={5}
            strokeDasharray="14 6"
          />
          <line
            x1={8}
            y1={226}
            x2={228}
            y2={226}
            stroke="#7B52E8"
            strokeWidth={5}
            strokeDasharray="14 6"
          />
          <line x1={55} y1={239} x2={175} y2={239} stroke="#7B52E8" strokeWidth={5} />
        </g>
      </AnimPop>

      <AnimDrawLine
        x1={275}
        y1={288}
        x2={435}
        y2={175}
        stroke="#F45454"
        strokeWidth={4.5}
        filter="url(#sketch)"
        length={240}
        delaySec={0.42}
        durationSec={0.45}
      />
      <AnimDrawLine
        x1={275}
        y1={400}
        x2={435}
        y2={575}
        stroke="#F45454"
        strokeWidth={4.5}
        filter="url(#sketch)"
        length={260}
        delaySec={0.42}
        durationSec={0.45}
      />

      <AnimPop delaySec={0.65} cx={817.5} cy={375}>
        <rect
          x={435}
          y={175}
          width={765}
          height={400}
          rx={6}
          fill="#0A0A0D"
          stroke="#F3F4F6"
          strokeWidth={3.5}
        />
        <text x={462} y={212} fontFamily={ZEN_FONTS.code} fontSize={16} fill="#66D97A">
          Search Images Videos Maps News Shopping Gmail More »
        </text>
        <text x={462} y={238} fontFamily={ZEN_FONTS.code} fontSize={15} fill="#4AA8F8">
          iGoogle | Web History | Settings | Sign in
        </text>
        <text
          x={462}
          y={290}
          fontFamily={ZEN_FONTS.code}
          fontSize={22}
          fontWeight={700}
          fill="#FFFFFF"
        >
          Google
        </text>
        <rect
          x={462}
          y={310}
          width={380}
          height={32}
          fill="#18181F"
          stroke="#66D97A"
          strokeWidth={2}
        />
        <text x={474} y={331} fontFamily={ZEN_FONTS.code} fontSize={15} fill="#D1D5DB">
          _ [Type search query via keyboard]
        </text>
        <text x={462} y={376} fontFamily={ZEN_FONTS.code} fontSize={16} fill="#F89428">
          [ Google Search ] [ I&apos;m Feeling Lucky ]
        </text>
        <text x={462} y={438} fontFamily={ZEN_FONTS.code} fontSize={14} fill="#66D97A">
          Advertising Programs Business Solutions +Google About
        </text>
        <text x={462} y={468} fontFamily={ZEN_FONTS.code} fontSize={14} fill="#858E96">
          © 1991–2012 - Text-Only Browser (Lynx)
        </text>
        <rect
          x={444}
          y={518}
          width={746}
          height={48}
          fill="rgba(244,84,84,0.12)"
          stroke="#F45454"
          strokeWidth={3}
        />
        <text x={458} y={538} fontFamily={ZEN_FONTS.code} fontSize={13.5} fill="#F3F4F6">
          {"(NORMAL LINK) Use right-arrow or <return> to activate."}
        </text>
        <text x={458} y={557} fontFamily={ZEN_FONTS.code} fontSize={13.5} fill="#F45454">
          Arrow keys: Up/Down to move. Right to follow link; Left to go back.
        </text>
      </AnimPop>

      <AnimFade delaySec={1.05}>
        <text
          x={818}
          y={615}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={20}
        >
          NO MOUSE OR GRAPHICAL UI — COMMAND LINE ONLY
        </text>
      </AnimFade>
    </g>
  );
}

function GraphicalAmazonWindow() {
  return (
    <AnimPop delaySec={0.65} cx={747.5} cy={372.5}>
      <rect
        x={435}
        y={170}
        width={625}
        height={405}
        rx={6}
        fill="#E6E6E6"
        stroke="#9CA3AF"
        strokeWidth={3.5}
      />
      <rect x={435} y={170} width={625} height={34} rx={4} fill="#23488C" />
      <text x={452} y={192} fontFamily={ZEN_FONTS.ui} fontSize={13} fontWeight={700} fill="#FFFFFF">
        Netscape Navigator 4.04 — http://www.amazon.com
      </text>

      <rect
        x={455}
        y={222}
        width={155}
        height={150}
        fill="#2B729E"
        stroke="#184C6E"
        strokeWidth={2}
      />
      <text
        x={532}
        y={305}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={72}
        fontWeight={700}
        fill="#8DC8E8"
      >
        A
      </text>
      <text
        x={532}
        y={352}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={18}
        fontWeight={700}
        fill="#111111"
      >
        amazon.com
      </text>

      <text
        x={820}
        y={264}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={27}
        fontWeight={700}
        fill="#111111"
      >
        Welcome to Amazon.com
      </text>
      <text
        x={820}
        y={298}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontSize={27}
        fontWeight={700}
        fill="#111111"
      >
        Books!
      </text>
      <text
        x={820}
        y={346}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontStyle="italic"
        fontSize={18}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        One million titles,
      </text>
      <text
        x={820}
        y={370}
        textAnchor="middle"
        fontFamily={ZEN_FONTS.ui}
        fontStyle="italic"
        fontSize={18}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        consistently low prices.
      </text>

      <text x={455} y={412} fontFamily={ZEN_FONTS.ui} fontSize={13.5} fill="#222222">
        (If you explore just one thing, make it our personal notification service.
      </text>
      <text x={455} y={430} fontFamily={ZEN_FONTS.ui} fontSize={13.5} fill="#222222">
        We think it&apos;s very cool!)
      </text>
      <text
        x={455}
        y={458}
        fontFamily={ZEN_FONTS.ui}
        fontSize={17}
        fontWeight={700}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        SPOTLIGHT! -- AUGUST 16TH
      </text>
      <text x={478} y={484} fontFamily={ZEN_FONTS.ui} fontSize={13.5} fill="#222222">
        These are the books we love, offered at Amazon.com low prices.
      </text>
      <text x={478} y={505} fontFamily={ZEN_FONTS.ui} fontSize={13.5} fill="#222222">
        The spotlight moves EVERY day so please come often.
      </text>
      <text
        x={455}
        y={544}
        fontFamily={ZEN_FONTS.ui}
        fontSize={17}
        fontWeight={700}
        fill="#1D4ED8"
        textDecoration="underline"
      >
        ONE MILLION TITLES
      </text>
    </AnimPop>
  );
}

function GraphicalBrowserView() {
  return (
    <g>
      <AnimRise delaySec={0.12}>
        <text
          x={190}
          y={218}
          textAnchor="middle"
          className="hand-label"
          fill="#9A72F8"
          fontSize={28}
        >
          GRAPHICAL (1995)
        </text>
      </AnimRise>

      <AnimPop delaySec={0.22} cx={198} cy={386}>
        <g transform="translate(80, 275)">
          <rect
            x={10}
            y={0}
            width={215}
            height={145}
            rx={10}
            fill="#DCD0FF"
            stroke="#7B52E8"
            strokeWidth={5}
          />
          <rect
            x={24}
            y={14}
            width={187}
            height={114}
            rx={4}
            fill="#EDE5FF"
            stroke="#7B52E8"
            strokeWidth={3}
          />
          <rect
            x={98}
            y={145}
            width={38}
            height={36}
            fill="#C4B0FA"
            stroke="#7B52E8"
            strokeWidth={4}
          />
          <rect
            x={52}
            y={180}
            width={130}
            height={14}
            rx={6}
            fill="#DCD0FF"
            stroke="#7B52E8"
            strokeWidth={4}
          />
          <rect
            x={195}
            y={185}
            width={26}
            height={36}
            rx={12}
            fill="#DCD0FF"
            stroke="#7B52E8"
            strokeWidth={3.5}
          />
          <line x1={208} y1={185} x2={208} y2={202} stroke="#7B52E8" strokeWidth={2.5} />
        </g>
      </AnimPop>

      <AnimDrawLine
        x1={295}
        y1={292}
        x2={435}
        y2={170}
        stroke="#F45454"
        strokeWidth={4.5}
        filter="url(#sketch)"
        length={220}
        delaySec={0.42}
        durationSec={0.45}
      />
      <AnimDrawLine
        x1={295}
        y1={402}
        x2={435}
        y2={575}
        stroke="#F45454"
        strokeWidth={4.5}
        filter="url(#sketch)"
        length={250}
        delaySec={0.42}
        durationSec={0.45}
      />

      <GraphicalAmazonWindow />

      <AnimPop delaySec={0.95} cx={1158} cy={225}>
        <text
          x={1158}
          y={232}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={20}
        >
          HEADINGS
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M1135,244 Q1110,275 1030,270"
        stroke="#F45454"
        strokeWidth={4}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={140}
        delaySec={1.0}
        durationSec={0.4}
      />
      <AnimFade delaySec={1.3}>
        <path
          d="M1040,262 L1027,270 L1039,278"
          fill="none"
          stroke="#F45454"
          strokeWidth={3.8}
          strokeLinecap="round"
        />
      </AnimFade>

      <AnimPop delaySec={1.25} cx={1158} cy={388}>
        <text
          x={1158}
          y={395}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={20}
        >
          PARAGRAPH
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M1135,408 Q1100,420 1052,415"
        stroke="#F45454"
        strokeWidth={4}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={120}
        delaySec={1.3}
        durationSec={0.4}
      />
      <AnimFade delaySec={1.6}>
        <path
          d="M1062,408 L1049,415 L1061,423"
          fill="none"
          stroke="#F45454"
          strokeWidth={3.8}
          strokeLinecap="round"
        />
      </AnimFade>

      <AnimPop delaySec={1.55} cx={1158} cy={511}>
        <text
          x={1158}
          y={518}
          textAnchor="middle"
          className="hand-label"
          fill="#F45454"
          fontSize={20}
        >
          HYPERLINKS
        </text>
      </AnimPop>
      <AnimDrawPath
        d="M1135,530 Q1090,545 1038,542"
        stroke="#F45454"
        strokeWidth={4}
        strokeLinecap="round"
        filter="url(#sketch)"
        length={120}
        delaySec={1.6}
        durationSec={0.4}
      />
      <AnimFade delaySec={1.9}>
        <path
          d="M1048,534 L1035,542 L1048,550"
          fill="none"
          stroke="#F45454"
          strokeWidth={3.8}
          strokeLinecap="round"
        />
      </AnimFade>
    </g>
  );
}

export function BrowsersScene() {
  return (
    <g>
      <AnimPop delaySec={0.05} cx={82} cy={92}>
        <Html5Badge x={82} y={92} scale={0.65} />
      </AnimPop>
      <AnimRise delaySec={0}>
        <text x={640} y={96} textAnchor="middle" className="hand-title" fontSize={52}>
          HTML
        </text>
      </AnimRise>

      <Sequence from={0} durationInFrames={BROWSER_SPLIT_FRAME} layout="none">
        <TextBrowserView />
      </Sequence>
      <Sequence from={BROWSER_SPLIT_FRAME} durationInFrames={BROWSER_SPLIT_FRAME} layout="none">
        <GraphicalBrowserView />
      </Sequence>
    </g>
  );
}
