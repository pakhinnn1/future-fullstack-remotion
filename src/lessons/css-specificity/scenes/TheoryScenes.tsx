import { getBeatStartFrame } from "../../../zen/types";
import {
  BeatFadeRise,
  type BeatSceneProps,
  BeatWipe,
  HtmlOrganicSnippet,
  SvgArrow,
  SvgRectBox,
} from "../primitives";

export function IntroScene({ beatDurations }: BeatSceneProps) {
  const beat = (index: number) => getBeatStartFrame(beatDurations, index);

  return (
    <div className="relative w-full h-full">
      <BeatFadeRise
        beatDurations={beatDurations}
        beat={0}
        className="absolute left-[170px] top-[70px] w-[940px] h-[126px] rounded-[18px] bg-[#0099ff] flex items-center justify-center shadow-lg"
      >
        <span className="font-black text-white text-[92px] tracking-[0.02em] leading-none">
          SPECIFICITY
        </span>
      </BeatFadeRise>
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="absolute left-0 right-0 top-[208px] text-center font-black text-white text-[32px] tracking-[0.04em]"
      >
        EXPLAINED IN DETAIL
      </BeatWipe>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={1}
        className="absolute left-0 right-0 top-[266px] flex items-center justify-center gap-[120px] font-code font-bold text-[84px] leading-none"
      >
        <span className="text-[#d665ff]">#h1</span>
        <span className="text-[#8e6ff7]">.h1</span>
        <span className="text-[#4ca9f6]">h1</span>
      </BeatFadeRise>

      <svg
        className="hand-svg-layer absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
      >
        <SvgArrow
          pathD="M 255 398 L 1020 398"
          headD="M 994 374 L 1023 398 L 994 422"
          color="#f95252"
          strokeWidth={9}
          startFrame={beat(2)}
        />
      </svg>
      <BeatWipe
        beatDurations={beatDurations}
        beat={2}
        className="font-marker absolute left-0 right-0 top-[414px] text-center text-[46px] text-[#f95252]"
      >
        LOWER PRIORITY
      </BeatWipe>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="absolute left-[210px] top-[492px] w-[860px] grid grid-cols-2 gap-[44px]"
      >
        <div className="text-left rounded-xl bg-[#181818] border-2 border-[#858e95] p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black tracking-widest text-white uppercase">
              THEORY (SLIDES 1–7)
            </span>
          </div>
          <div className="grid grid-cols-4 border border-[#858e95]/70 text-center text-xs py-1.5 bg-[#1f1f1f]">
            <span className="font-code text-[#69da7c] font-bold">#heading</span>
            <span className="font-marker text-[#69da7c] text-base">1</span>
            <span className="font-marker text-[#9874f9] text-base">0</span>
            <span className="font-marker text-[#4ca9f6] text-base">0</span>
          </div>
          <p className="text-[12px] text-zinc-400 leading-snug">
            Animated Cascade, Sports Table analogy, 4-way selector showdown &amp; Summary Card.
          </p>
        </div>

        <div className="text-left rounded-xl bg-[#181818] border-2 border-[#4ca9f6] p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black tracking-widest text-white uppercase">
              APPLICATION (11:19)
            </span>
          </div>
          <div className="rounded-lg bg-[#339af0] py-2 px-3 text-center">
            <div className="text-white font-bold text-sm leading-tight">Get started now</div>
            <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#9775fa] text-[10px] text-white font-semibold">
              Get started
            </span>
          </div>
          <p className="text-[12px] text-zinc-400 leading-snug">
            Quill CTA class override &amp; Chrome DevTools specificity strikethrough.
          </p>
        </div>
      </BeatFadeRise>
    </div>
  );
}

export function CascadeScene({ beatDurations }: BeatSceneProps) {
  const beat = (index: number) => getBeatStartFrame(beatDurations, index);

  return (
    <div className="relative w-full h-full">
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[62px] text-center text-[58px] text-[#4ca9f6] leading-none"
      >
        THE CASCADE
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={1}
        className="font-marker absolute left-0 right-0 top-[168px] text-center text-[37px] text-[#fe912a] leading-[1.15]"
      >
        STYLES DECLARED LATER WILL TAKE PRIORITY
        <br />
        WHEN THE SELECTORS ARE THE SAME
      </BeatWipe>

      <svg
        className="hand-svg-layer absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
      >
        <SvgRectBox
          x={118}
          y={370}
          w={516}
          h={164}
          color="#858e95"
          strokeWidth={3}
          startFrame={beat(2)}
        />
        <SvgRectBox
          x={820}
          y={312}
          w={388}
          h={320}
          color="#858e95"
          strokeWidth={3}
          startFrame={beat(3)}
        />
        <SvgRectBox
          x={848}
          y={329}
          w={45}
          h={45}
          color="#f95252"
          strokeWidth={3}
          startFrame={beat(5)}
        />
        <SvgRectBox
          x={848}
          y={493}
          w={45}
          h={45}
          color="#f95252"
          strokeWidth={3}
          startFrame={beat(5)}
        />
        <SvgArrow
          pathD="M 738 416 C 742 362, 782 352, 838 353"
          headD="M 827 345 L 840 353 L 827 362"
          color="#f95252"
          strokeWidth={3.5}
          startFrame={beat(5)}
        />
        <SvgArrow
          pathD="M 745 498 C 752 532, 790 534, 838 534"
          headD="M 827 526 L 840 534 L 827 543"
          color="#f95252"
          strokeWidth={3.5}
          startFrame={beat(5)}
        />
        <SvgRectBox
          x={879}
          y={534}
          w={232}
          h={41}
          color="#f95252"
          strokeWidth={3}
          startFrame={beat(6)}
        />
        <SvgArrow
          pathD="M 1018 676 C 1048 676, 1058 636, 1058 594"
          headD="M 1049 605 L 1058 592 L 1067 605"
          color="#f95252"
          strokeWidth={3.5}
          startFrame={beat(6)}
        />
      </svg>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={2}
        className="font-code text-[24px] leading-[1.52] absolute left-[136px] top-[394px]"
      >
        <div>
          <span className="tok-br">&lt;</span>
          <span className="tok-tag">body</span>
          <span className="tok-br">&gt;</span>
        </div>
        <div>
          <span className="indent-guide" />
          <span className="tok-br">&lt;</span>
          <span className="tok-tag">h1</span>
          <span className="tok-br">&gt;</span>
          <span className="tok-txt">Banjo Skateboard</span>
          <span className="tok-br">&lt;/</span>
          <span className="tok-tag">h1</span>
          <span className="tok-br">&gt;</span>
        </div>
        <div>
          <span className="tok-br">&lt;/</span>
          <span className="tok-tag">body</span>
          <span className="tok-br">&gt;</span>
        </div>
      </BeatFadeRise>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="font-code text-[25px] leading-[1.5] absolute left-[854px] top-[333px]"
      >
        <div>
          <span className="tok-sel">h1</span> <span className="tok-brace">{"{"}</span>
        </div>
        <div>
          <span className="indent-guide" />
          <span className="tok-prop">color</span>
          <span className="tok-eq">:</span>{" "}
          <span className="vscode-swatch" style={{ backgroundColor: "#0000ff" }} />
          <span className="tok-val">blue</span>
          <span className="tok-eq">;</span>
        </div>
        <div>
          <span className="tok-brace">{"}"}</span>
        </div>
      </BeatFadeRise>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={4}
        className="font-code text-[25px] leading-[1.5] absolute left-[854px] top-[497px]"
      >
        <div>
          <span className="tok-sel">h1</span> <span className="tok-brace">{"{"}</span>
        </div>
        <div>
          <span className="indent-guide" />
          <span className="tok-prop">color</span>
          <span className="tok-eq">:</span>{" "}
          <span className="vscode-swatch" style={{ backgroundColor: "#198754" }} />
          <span className="tok-val">green</span>
          <span className="tok-eq">;</span>
        </div>
        <div>
          <span className="tok-brace">{"}"}</span>
        </div>
      </BeatFadeRise>

      <BeatWipe
        beatDurations={beatDurations}
        beat={5}
        className="font-marker text-[#f95252] text-[30px] leading-[1.05] text-center absolute left-[652px] top-[426px] w-[176px]"
      >
        SAME
        <br />
        SELECTOR
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={6}
        className="font-marker text-[#f95252] text-[31px] leading-none absolute left-[696px] top-[658px]"
      >
        GREEN OVERRIDES BLUE
      </BeatWipe>
    </div>
  );
}

export function ConflictingScene({ beatDurations }: BeatSceneProps) {
  const beat = (index: number) => getBeatStartFrame(beatDurations, index);

  return (
    <div className="relative w-full h-full">
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[62px] text-center text-[58px] text-[#4ca9f6] leading-none"
      >
        CONFLICTING SELECTORS
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={1}
        className="font-marker absolute left-0 right-0 top-[168px] text-center text-[35px] text-[#fe912a] leading-[1.16]"
      >
        WHEN STYLES ARE APPLIED TO THE SAME ELEMENT USING A DIFFERENT
        <br />
        TYPE OF SELECTOR THE OUTCOME IS DETERMINED BY SPECIFICITY
      </BeatWipe>

      <svg
        className="hand-svg-layer absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
      >
        <SvgRectBox
          x={86}
          y={383}
          w={582}
          h={128}
          color="#858e95"
          strokeWidth={3}
          startFrame={beat(2)}
        />
        <SvgRectBox
          x={882}
          y={313}
          w={344}
          h={276}
          color="#858e95"
          strokeWidth={3}
          startFrame={beat(3)}
        />
        <SvgRectBox
          x={904}
          y={329}
          w={152}
          h={36}
          color="#f95252"
          strokeWidth={3}
          startFrame={beat(4)}
        />
        <SvgRectBox
          x={904}
          y={465}
          w={42}
          h={36}
          color="#f95252"
          strokeWidth={3}
          startFrame={beat(4)}
        />
        <SvgArrow
          pathD="M 794 391 C 798 352, 842 346, 894 346"
          headD="M 883 338 L 896 346 L 883 355"
          color="#f95252"
          strokeWidth={3.5}
          startFrame={beat(4)}
        />
        <SvgArrow
          pathD="M 796 476 C 802 496, 842 492, 894 486"
          headD="M 883 479 L 896 486 L 884 496"
          color="#f95252"
          strokeWidth={3.5}
          startFrame={beat(4)}
        />
        <SvgRectBox
          x={936}
          y={498}
          w={208}
          h={36}
          color="#f95252"
          strokeWidth={3}
          startFrame={beat(5)}
        />
        <SvgArrow
          pathD="M 1044 616 L 1042 548"
          headD="M 1034 559 L 1042 546 L 1051 559"
          color="#f95252"
          strokeWidth={3.5}
          startFrame={beat(5)}
        />
      </svg>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={2}
        className="font-code text-[20px] leading-[1.52] absolute left-[102px] top-[401px]"
      >
        <div>
          <span className="tok-br">&lt;</span>
          <span className="tok-tag">body</span>
          <span className="tok-br">&gt;</span>
        </div>
        <div>
          <span className="indent-guide" />
          <span className="tok-br">&lt;</span>
          <span className="tok-tag">h1</span> <span className="tok-attr">class</span>
          <span className="tok-eq">=</span>
          <span className="tok-str">&quot;heading&quot;</span>
          <span className="tok-br">&gt;</span>
          <span className="tok-txt">Banjo Skateboard</span>
          <span className="tok-br">&lt;/</span>
          <span className="tok-tag">h1</span>
          <span className="tok-br">&gt;</span>
        </div>
        <div>
          <span className="tok-br">&lt;/</span>
          <span className="tok-tag">body</span>
          <span className="tok-br">&gt;</span>
        </div>
      </BeatFadeRise>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="font-code text-[22px] leading-[1.48] absolute left-[911px] top-[332px]"
      >
        <div>
          <span className="tok-sel">.heading</span> <span className="tok-brace">{"{"}</span>
        </div>
        <div>
          <span className="indent-guide" />
          <span className="tok-prop">color</span>
          <span className="tok-eq">:</span>{" "}
          <span className="vscode-swatch" style={{ backgroundColor: "#0000ff" }} />
          <span className="tok-val">blue</span>
          <span className="tok-eq">;</span>
        </div>
        <div>
          <span className="tok-brace">{"}"}</span>
        </div>
        <div className="mt-[38px]">
          <span className="tok-sel">h1</span> <span className="tok-brace">{"{"}</span>
        </div>
        <div>
          <span className="indent-guide" />
          <span className="tok-prop">color</span>
          <span className="tok-eq">:</span>{" "}
          <span className="vscode-swatch" style={{ backgroundColor: "#198754" }} />
          <span className="tok-val">green</span>
          <span className="tok-eq">;</span>
        </div>
        <div>
          <span className="tok-brace">{"}"}</span>
        </div>
      </BeatFadeRise>

      <BeatWipe
        beatDurations={beatDurations}
        beat={4}
        className="font-marker text-[#f95252] text-[30px] leading-[1.06] text-center absolute left-[722px] top-[404px] w-[156px]"
      >
        DIFFERENT
        <br />
        SELECTORS
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={5}
        className="font-marker text-[#f95252] text-[30px] leading-[1.06] text-center absolute left-[916px] top-[623px] w-[280px]"
      >
        GREEN DOES
        <br />
        NOT OVERRIDE BLUE
      </BeatWipe>
    </div>
  );
}

const SPORTS_ROWS = [
  { club: "Arsenal", wins: "7", draws: "2", gd: "3", bordered: true },
  { club: "Man City", wins: "5", draws: "4", gd: "20", bordered: true },
  { club: "Liverpool", wins: "5", draws: "4", gd: "8", bordered: false },
] as const;

export function SportsScene({ beatDurations }: BeatSceneProps) {
  const beat = (index: number) => getBeatStartFrame(beatDurations, index);

  return (
    <div className="relative w-full h-full">
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[62px] text-center text-[58px] text-[#4ca9f6] leading-none"
      >
        SPORTS TABLE
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={1}
        className="font-marker absolute left-0 right-0 top-[168px] text-center text-[37px] text-[#fe912a] leading-[1.16]"
      >
        TEAM RANKINGS ARE DETERMINED USING
        <br />A SYSTEM OF PRIORITY
      </BeatWipe>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={2}
        className="absolute left-[326px] top-[396px] w-[622px] border-[3px] border-[#858e95] bg-[#1f1f1f]"
      >
        <div className="grid grid-cols-[180px_142px_146px_148px] border-b-[3px] border-[#858e95] h-[50px] items-center text-white font-bold text-[19px] text-center">
          <div>Club</div>
          <div>Wins</div>
          <div>Draws</div>
          <div>GD</div>
        </div>
        {SPORTS_ROWS.map((row) => (
          <div
            key={row.club}
            className={`grid grid-cols-[180px_142px_146px_148px] ${row.bordered ? "border-b-[3px] border-[#858e95]" : ""} h-[49px] items-center text-white font-bold text-[19px]`}
          >
            <div className="pl-4">{row.club}</div>
            <div className="text-right pr-5">{row.wins}</div>
            <div className="text-right pr-5">{row.draws}</div>
            <div className="text-right pr-5">{row.gd}</div>
          </div>
        ))}
        <div className="absolute top-0 bottom-0 left-[180px] w-[3px] bg-[#858e95]" />
        <div className="absolute top-0 bottom-0 left-[322px] w-[3px] bg-[#858e95]" />
        <div className="absolute top-0 bottom-0 left-[468px] w-[3px] bg-[#858e95]" />
      </BeatFadeRise>

      <svg
        className="hand-svg-layer absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
      >
        <SvgArrow
          pathD="M 538 378 L 951 378"
          headD="M 941 370 L 953 378 L 941 386"
          color="#f95252"
          strokeWidth={3.6}
          startFrame={beat(3)}
        />
        <SvgRectBox
          x={601}
          y={454}
          w={40}
          h={35}
          color="#4ca9f6"
          strokeWidth={3.2}
          startFrame={beat(4)}
        />
        <SvgArrow
          pathD="M 272 475 L 315 475"
          headD="M 306 467 L 317 475 L 306 483"
          color="#69da7c"
          strokeWidth={3.6}
          startFrame={beat(4)}
        />
        <SvgArrow
          pathD="M 277 531 C 282 514, 304 512, 325 517"
          headD="M 316 508 L 327 518 L 314 524"
          color="#69da7c"
          strokeWidth={3.6}
          startFrame={beat(5)}
        />
        <SvgRectBox
          x={903}
          y={506}
          w={39}
          h={82}
          color="#4ca9f6"
          strokeWidth={3.2}
          startFrame={beat(6)}
        />
        <SvgArrow
          pathD="M 1058 544 C 1030 512, 988 504, 958 518"
          headD="M 969 523 L 956 519 L 963 507"
          color="#4ca9f6"
          strokeWidth={3.6}
          startFrame={beat(6)}
        />
      </svg>

      <BeatWipe
        beatDurations={beatDurations}
        beat={3}
        className="font-marker text-[#f95252] text-[33px] absolute left-[642px] top-[314px]"
      >
        LOWER PRIORITY
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={4}
        className="font-marker text-[#69da7c] text-[29px] leading-[1.04] text-center absolute left-[118px] top-[443px] w-[150px]"
      >
        1<span className="text-[20px] align-top">ST</span> PLACE AS
        <br />
        MOST WINS
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={5}
        className="font-marker text-[#69da7c] text-[28px] leading-[1.04] text-center absolute left-[92px] top-[524px] w-[206px]"
      >
        2<span className="text-[19px] align-top">ND</span> PLACE AS
        <br />
        AHEAD ON
        <br />
        GOAL DIFFERENCE
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={6}
        className="font-marker text-[#4ca9f6] text-[29px] leading-[1.04] text-center absolute left-[998px] top-[550px] w-[236px]"
      >
        LARGEST NUMBER
        <br />
        BUT LOWEST
        <br />
        PRIORITY
      </BeatWipe>
    </div>
  );
}

const COMPETING_CSS_RULES = [
  { selector: "#heading", swatch: "#e03131", value: "red" },
  { selector: ".textbox .large", swatch: "#ffd43b", value: "yellow" },
  { selector: "div div .large", swatch: "#2f9e44", value: "green" },
  { selector: "div div h1", swatch: "#1c7ed6", value: "blue" },
] as const;

export function WhatIsScene({ beatDurations }: BeatSceneProps) {
  const beat = (index: number) => getBeatStartFrame(beatDurations, index);

  return (
    <div className="relative w-full h-full">
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[62px] text-center text-[58px] text-[#4ca9f6] leading-none"
      >
        WHAT IS SPECIFICITY?
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={1}
        className="font-marker absolute left-0 right-0 top-[168px] text-center text-[36px] text-[#fe912a] leading-[1.16]"
      >
        DETERMINES THE PRIORITY OF A CSS RULE WHEN
        <br />
        MULTIPLE RULES APPLY TO THE SAME ELEMENT
      </BeatWipe>

      <svg
        className="hand-svg-layer absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
      >
        <SvgRectBox
          x={126}
          y={376}
          w={678}
          h={162}
          color="#858e95"
          strokeWidth={3}
          startFrame={beat(2)}
        />
        <SvgRectBox
          x={856}
          y={280}
          w={258}
          h={400}
          color="#858e95"
          strokeWidth={3}
          startFrame={beat(3)}
        />
        <SvgArrow
          pathD="M 610 626 C 618 572, 738 552, 843 571"
          headD="M 833 561 L 845 572 L 831 579"
          color="#f95252"
          strokeWidth={3.8}
          startFrame={beat(4)}
        />
      </svg>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={2}
        className="absolute left-[156px] top-[395px]"
      >
        <HtmlOrganicSnippet compact={false} />
      </BeatFadeRise>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="font-code text-[19.5px] leading-[1.35] absolute left-[878px] top-[296px] flex flex-col gap-[22px]"
      >
        {COMPETING_CSS_RULES.map((rule) => (
          <div key={rule.selector}>
            <div>
              <span className="tok-sel">{rule.selector}</span>{" "}
              <span className="tok-brace">{"{"}</span>
            </div>
            <div>
              <span className="indent-guide" />
              <span className="tok-prop">color</span>
              <span className="tok-eq">:</span>{" "}
              <span className="vscode-swatch" style={{ backgroundColor: rule.swatch }} />
              <span className="tok-val">{rule.value}</span>
              <span className="tok-eq">;</span>
            </div>
            <div>
              <span className="tok-brace">{"}"}</span>
            </div>
          </div>
        ))}
      </BeatFadeRise>

      <BeatWipe
        beatDurations={beatDurations}
        beat={4}
        className="font-marker text-[#f95252] text-[30px] leading-[1.06] text-center absolute left-[420px] top-[632px] w-[384px]"
      >
        DIFFERENT WAYS OF SELECTING
        <br />
        THE SAME ELEMENT
      </BeatWipe>
    </div>
  );
}
