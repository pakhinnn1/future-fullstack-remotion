import { interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { EASE_OUT, progressAt } from "../../../zen/motion";
import { ZEN_COLORS } from "../../../zen/tokens";
import { getBeatStartFrame } from "../../../zen/types";
import {
  BeatFadeRise,
  BeatPopScore,
  type BeatSceneProps,
  BeatWipe,
  HtmlOrganicSnippet,
  SvgArrow,
  SvgRectBox,
} from "../primitives";

const SUMMARY_CSS_RULES = [
  { selector: "#heading", swatch: "#e03131", value: "red" },
  { selector: ".textbox .large", swatch: "#ffd43b", value: "yellow" },
  { selector: "div div .large", swatch: "#2f9e44", value: "green" },
  { selector: "div div h1", swatch: "#1c7ed6", value: "blue" },
] as const;

export function CalculationScene({ beatDurations }: BeatSceneProps) {
  const beat = (index: number) => getBeatStartFrame(beatDurations, index);

  return (
    <div className="relative w-full h-full">
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[62px] text-center text-[58px] text-[#4ca9f6] leading-none"
      >
        SPECIFICITY CALCULATION
      </BeatWipe>

      <svg
        className="hand-svg-layer absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
      >
        <SvgRectBox
          x={300}
          y={170}
          w={678}
          h={158}
          color="#858e95"
          strokeWidth={3}
          startFrame={beat(1)}
        />
        <SvgArrow
          pathD="M 386 407 L 1145 407"
          headD="M 1134 398 L 1147 407 L 1134 416"
          color="#f95252"
          strokeWidth={3.6}
          startFrame={beat(2)}
        />
        <SvgArrow
          pathD="M 51 422 C 51 463, 74 486, 106 500"
          headD="M 94 504 L 108 501 L 100 489"
          color="#69da7c"
          strokeWidth={3.8}
          startFrame={beat(7)}
        />
      </svg>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={1}
        className="absolute left-[332px] top-[187px]"
      >
        <HtmlOrganicSnippet compact={false} />
      </BeatFadeRise>

      <BeatWipe
        beatDurations={beatDurations}
        beat={2}
        className="font-marker text-[#f95252] text-[31px] absolute left-[655px] top-[358px]"
      >
        LOWER PRIORITY
      </BeatWipe>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={2}
        className="absolute left-[122px] top-[426px] w-[1026px] border-[3px] border-[#858e95] bg-[#1f1f1f]"
      >
        <div className="grid grid-cols-[226px_256px_286px_252px] border-b-[3px] border-[#858e95] h-[51px] items-center text-white font-bold text-[19px] text-center">
          <div>Selector</div>
          <div>ID</div>
          <div>Class &amp; Pseudo-class</div>
          <div>Type</div>
        </div>

        <div className="grid grid-cols-[226px_256px_286px_252px] border-b-[3px] border-[#858e95] h-[50px] items-center">
          <BeatPopScore
            beatDurations={beatDurations}
            beat={3}
            staggerIndex={0}
            className="pl-5 font-bold text-[19px] text-[#69da7c]"
          >
            #heading
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={3}
            staggerIndex={1}
            className="text-center font-marker text-[33px] text-[#69da7c]"
          >
            1
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={3}
            staggerIndex={2}
            className="text-center font-marker text-[33px] text-[#9874f9]"
          >
            0
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={3}
            staggerIndex={3}
            className="text-center font-marker text-[33px] text-[#4ca9f6]"
          >
            0
          </BeatPopScore>
        </div>

        <div className="grid grid-cols-[226px_256px_286px_252px] border-b-[3px] border-[#858e95] h-[50px] items-center">
          <BeatPopScore
            beatDurations={beatDurations}
            beat={4}
            staggerIndex={0}
            className="pl-3 font-bold text-[19px] text-[#9874f9]"
          >
            .textbox .large
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={4}
            staggerIndex={1}
            className="text-center font-marker text-[33px] text-[#69da7c]"
          >
            0
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={4}
            staggerIndex={2}
            className="text-center font-marker text-[33px] text-[#9874f9]"
          >
            2
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={4}
            staggerIndex={3}
            className="text-center font-marker text-[33px] text-[#4ca9f6]"
          >
            0
          </BeatPopScore>
        </div>

        <div className="grid grid-cols-[226px_256px_286px_252px] border-b-[3px] border-[#858e95] h-[50px] items-center">
          <BeatPopScore
            beatDurations={beatDurations}
            beat={5}
            staggerIndex={0}
            className="pl-4 font-bold text-[19px]"
          >
            <span className="text-[#4ca9f6]">div div </span>
            <span className="text-[#9874f9]">.large</span>
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={5}
            staggerIndex={1}
            className="text-center font-marker text-[33px] text-[#69da7c]"
          >
            0
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={5}
            staggerIndex={2}
            className="text-center font-marker text-[33px] text-[#9874f9]"
          >
            1
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={5}
            staggerIndex={3}
            className="text-center font-marker text-[33px] text-[#4ca9f6]"
          >
            2
          </BeatPopScore>
        </div>

        <div className="grid grid-cols-[226px_256px_286px_252px] h-[50px] items-center">
          <BeatPopScore
            beatDurations={beatDurations}
            beat={6}
            staggerIndex={0}
            className="pl-3 font-bold text-[19px] text-[#4ca9f6]"
          >
            div div h1
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={6}
            staggerIndex={1}
            className="text-center font-marker text-[33px] text-[#69da7c]"
          >
            0
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={6}
            staggerIndex={2}
            className="text-center font-marker text-[33px] text-[#9874f9]"
          >
            0
          </BeatPopScore>
          <BeatPopScore
            beatDurations={beatDurations}
            beat={6}
            staggerIndex={3}
            className="text-center font-marker text-[33px] text-[#4ca9f6]"
          >
            3
          </BeatPopScore>
        </div>

        <div className="absolute top-0 bottom-0 left-[226px] w-[3px] bg-[#858e95]" />
        <div className="absolute top-0 bottom-0 left-[482px] w-[3px] bg-[#858e95]" />
        <div className="absolute top-0 bottom-0 left-[768px] w-[3px] bg-[#858e95]" />
      </BeatFadeRise>

      <BeatWipe
        beatDurations={beatDurations}
        beat={7}
        className="font-marker text-[#69da7c] text-[29px] leading-[1.02] text-center absolute left-[12px] top-[354px] w-[138px]"
      >
        HIGHEST
        <br />
        SPECIFICITY
      </BeatWipe>
    </div>
  );
}

export function GuidanceScene({ beatDurations }: BeatSceneProps) {
  const beat = (index: number) => getBeatStartFrame(beatDurations, index);

  return (
    <div className="relative w-full h-full">
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[64px] text-center text-[58px] text-[#4ca9f6] leading-none"
      >
        SPECIFICITY GUIDANCE
      </BeatWipe>

      <svg
        className="hand-svg-layer absolute inset-0 w-full h-full pointer-events-none z-20"
        viewBox="0 0 1280 720"
      >
        <SvgArrow
          pathD="M 1006 106 C 986 142, 938 144, 903 122"
          headD="M 915 119 L 901 121 L 907 134"
          color="#f95252"
          strokeWidth={3.8}
          startFrame={beat(0)}
        />
      </svg>

      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker text-[#f95252] text-[30px] absolute left-[944px] top-[62px]"
      >
        DON’T WORRY!
      </BeatWipe>

      <BeatWipe
        beatDurations={beatDurations}
        beat={1}
        className="font-marker absolute left-0 right-0 top-[173px] text-center text-[34px] text-[#fe912a] leading-[1.16]"
      >
        IT IS COMMON TO USE THE TYPE SELECTOR FOR GLOBAL STYLES AND THE
        <br />
        CLASS SELECTOR TO OVERRIDE THIS FOR SPECIFIC STYLING
      </BeatWipe>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={2}
        className="absolute left-[24px] top-[282px] w-[574px] h-[418px] border-[4px] border-[#858e95] bg-white text-zinc-900 overflow-hidden shadow-2xl"
      >
        <div className="h-[48px] bg-[#10312b] px-5 flex items-center justify-between text-white text-[12px] font-medium">
          <div className="flex items-center gap-4 text-white/90">
            <span>Solutions ∨</span>
            <span>Customers</span>
            <span>Resources ∨</span>
            <span>Partners</span>
            <span>Pricing</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/80">Login</span>
            <span className="px-3.5 py-1.5 rounded-full bg-[#38d976] text-[#0b2520] font-bold text-[11px]">
              Schedule a demo
            </span>
          </div>
        </div>
        <div className="p-6 grid grid-cols-[205px_1fr] gap-5 items-center h-[362px]">
          <div className="relative">
            <div className="text-right font-bold text-[22px] text-[#f95252] mb-1 leading-none">
              h2
            </div>
            <div className="border-[3.5px] border-[#f95252] px-3 py-2 mb-3">
              <div className="text-[24px] font-extrabold text-zinc-950 leading-[1.15] tracking-tight">
                Corporate spending at scale
              </div>
            </div>
            <p className="text-[11.5px] text-zinc-600 leading-relaxed">
              Manage corporate card spending at scale with custom card controls, automated receipt
              matching, and real-time rates on Visa cards.
            </p>
          </div>
          <div className="h-[238px] rounded-xl bg-gradient-to-br from-[#2a3b34] via-[#1c2823] to-[#0f1714] p-4 flex flex-col justify-between text-white relative overflow-hidden">
            <div className="bg-white/95 text-zinc-900 rounded-lg px-3 py-2 w-[138px] shadow">
              <div className="flex justify-between text-[10px] font-semibold">
                <span>Available funds</span>
                <span>€42.21</span>
              </div>
              <div className="mt-1.5 h-1.5 rounded-full bg-zinc-200 overflow-hidden">
                <div className="w-3/4 h-full bg-[#38d976]" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5 w-[138px] text-[10px] font-semibold">
              <div className="bg-white/90 text-[#1d6fa5] rounded px-2.5 py-1">View PIN</div>
              <div className="bg-white/90 text-[#1d6fa5] rounded px-2.5 py-1">Freeze card</div>
              <div className="bg-white/90 text-[#1d6fa5] rounded px-2.5 py-1">
                View subscriptions
              </div>
            </div>
            <div className="absolute right-3 top-9 w-[150px] h-[94px] rounded-xl bg-gradient-to-tr from-[#1a3a31] to-[#345c4f] border border-white/20 p-3 flex flex-col justify-between rotate-[-14deg] shadow-xl">
              <div className="w-6 h-4 rounded bg-amber-200/70" />
              <div className="text-right text-[11px] font-black tracking-wider text-white/80">
                VISA
              </div>
            </div>
            <div className="self-end bg-emerald-100 text-emerald-950 rounded-md px-2.5 py-1 text-[9.5px] font-bold shadow">
              Dianne Russell • €100.00 Approved
            </div>
          </div>
        </div>
      </BeatFadeRise>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="absolute left-[682px] top-[282px] w-[574px] h-[418px] border-[4px] border-[#858e95] bg-[#10312b] text-white overflow-hidden shadow-2xl"
      >
        <div className="h-[48px] px-6 flex items-center justify-between border-b border-white/10 text-[12px]">
          <span className="font-extrabold text-[19px] tracking-tight">Payhawk</span>
          <div className="flex items-center gap-4 text-white/85">
            <span className="text-[#69da7c] font-semibold">What’s new</span>
            <span>Product ∨</span>
            <span>Solutions ∨</span>
            <span>Customers</span>
          </div>
        </div>
        <div className="px-7 pt-5 pb-6 grid grid-cols-[1fr_140px] gap-5 items-center">
          <div>
            <div className="font-bold text-[22px] text-[#69da7c] mb-1.5 leading-none">.white</div>
            <div className="border-[3.5px] border-[#69da7c] px-3.5 py-2.5 mb-3.5">
              <div className="text-[34px] font-extrabold text-white leading-[1.1] tracking-tight">
                Business spend,
                <br />
                reinvented.
              </div>
            </div>
            <p className="text-[11.5px] text-white/80 leading-relaxed mb-4">
              We’re reinventing business spend with one global solution combining corporate cards,
              expense management, and Accounts Payable.
            </p>
            <div className="flex items-center gap-2.5">
              <span className="px-4 py-2 rounded-full bg-[#38d976] text-[#0b2520] font-bold text-[11.5px]">
                Schedule a demo
              </span>
              <span className="px-4 py-2 rounded-full bg-white text-zinc-900 font-bold text-[11.5px]">
                Try it out
              </span>
            </div>
          </div>
          <div className="h-[246px] rounded-xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-white/15 p-3.5 flex flex-col justify-between shadow-2xl">
            <div className="w-7 h-5 rounded bg-zinc-400/70 self-end" />
            <div className="text-[13px] font-black tracking-widest text-white/75 rotate-90 origin-left translate-x-4">
              VISA
            </div>
            <div className="rounded bg-emerald-950/90 border border-emerald-500/30 p-2 text-[9px] text-emerald-200">
              Dianne Russell
              <br />
              <span className="text-white/60">Magic mouse • Approved</span>
            </div>
          </div>
        </div>
      </BeatFadeRise>
    </div>
  );
}

export function SummaryScene({ beatDurations }: BeatSceneProps) {
  const beat = (index: number) => getBeatStartFrame(beatDurations, index);

  return (
    <div className="relative w-full h-full">
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[44px] text-center text-[25px] text-[#4ca9f6] leading-none"
      >
        SUMMARY CARD
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[70px] text-center text-[58px] text-[#4ca9f6] leading-none"
      >
        SPECIFICITY
      </BeatWipe>

      <svg
        className="hand-svg-layer absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1280 720"
      >
        <SvgRectBox
          x={42}
          y={149}
          w={1192}
          h={545}
          color="#4ca9f6"
          strokeWidth={3.2}
          startFrame={beat(0)}
        />
        <SvgRectBox
          x={454}
          y={272}
          w={448}
          h={91}
          color="#858e95"
          strokeWidth={2.8}
          startFrame={beat(2)}
        />
        <SvgRectBox
          x={454}
          y={371}
          w={146}
          h={236}
          color="#858e95"
          strokeWidth={2.8}
          startFrame={beat(3)}
        />
        <SvgArrow
          pathD="M 738 410 L 896 410"
          headD="M 887 403 L 898 410 L 887 417"
          color="#f95252"
          strokeWidth={3.2}
          startFrame={beat(3)}
        />
        <SvgArrow
          pathD="M 617 398 C 600 416, 599 462, 616 484"
          headD="M 607 482 L 617 486 L 616 474"
          color="#f95252"
          strokeWidth={3.4}
          startFrame={beat(3)}
        />
      </svg>

      <BeatWipe
        beatDurations={beatDurations}
        beat={1}
        className="font-marker absolute left-[90px] right-[90px] top-[179px] text-center text-[36px] text-[#858e95] leading-[1.12]"
      >
        DETERMINES PRIORITY OF A CSS RULE WHEN MULTIPLE
        <br />
        CONFLICTING RULES ARE APPLIED TO THE SAME ELEMENT
      </BeatWipe>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={2}
        className="absolute left-[474px] top-[278px]"
      >
        <HtmlOrganicSnippet compact />
      </BeatFadeRise>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="font-code text-[11.5px] leading-[1.34] absolute left-[466px] top-[381px] flex flex-col gap-[11px]"
      >
        {SUMMARY_CSS_RULES.map((rule) => (
          <div key={rule.selector}>
            <div>
              <span className="tok-sel">{rule.selector}</span>{" "}
              <span className="tok-brace">{"{"}</span>
            </div>
            <div>
              <span className="indent-guide-sm" />
              <span className="tok-prop">color</span>:{" "}
              <span className="vscode-swatch-sm" style={{ backgroundColor: rule.swatch }} />
              <span className="tok-val">{rule.value}</span>;
            </div>
            <div>
              <span className="tok-brace">{"}"}</span>
            </div>
          </div>
        ))}
      </BeatFadeRise>

      <BeatWipe
        beatDurations={beatDurations}
        beat={3}
        className="font-marker text-[#f95252] text-[19px] leading-[1.02] text-center absolute left-[624px] top-[377px] w-[96px]"
      >
        HIGHEST
        <br />
        SPECIFICITY
      </BeatWipe>
      <BeatWipe
        beatDurations={beatDurations}
        beat={3}
        className="font-marker text-[#f95252] text-[19px] leading-none absolute left-[753px] top-[384px]"
      >
        LOWER PRIORITY
      </BeatWipe>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={3}
        className="absolute left-[620px] top-[425px] w-[289px] border-[2.5px] border-[#858e95] bg-[#1f1f1f]"
      >
        <div className="grid grid-cols-[108px_56px_68px_52px] border-b-[2.5px] border-[#858e95] h-[42px] items-center text-white font-bold text-[10.5px] text-center leading-[1.12]">
          <div>Selector</div>
          <div>ID</div>
          <div>
            Class &amp;
            <br />
            Pseudo-
            <br />
            class
          </div>
          <div>Type</div>
        </div>
        <div className="grid grid-cols-[108px_56px_68px_52px] border-b-[2.5px] border-[#858e95] h-[28px] items-center">
          <div className="pl-2 font-bold text-[11px] text-[#69da7c]">#heading</div>
          <div className="text-center font-marker text-[20px] text-[#69da7c]">1</div>
          <div className="text-center font-marker text-[20px] text-[#9874f9]">0</div>
          <div className="text-center font-marker text-[20px] text-[#4ca9f6]">0</div>
        </div>
        <div className="grid grid-cols-[108px_56px_68px_52px] border-b-[2.5px] border-[#858e95] h-[28px] items-center">
          <div className="pl-1.5 font-bold text-[11px] text-[#9874f9]">.textbox .large</div>
          <div className="text-center font-marker text-[20px] text-[#69da7c]">0</div>
          <div className="text-center font-marker text-[20px] text-[#9874f9]">2</div>
          <div className="text-center font-marker text-[20px] text-[#4ca9f6]">0</div>
        </div>
        <div className="grid grid-cols-[108px_56px_68px_52px] border-b-[2.5px] border-[#858e95] h-[28px] items-center">
          <div className="pl-1.5 font-bold text-[11px]">
            <span className="text-[#4ca9f6]">div div </span>
            <span className="text-[#9874f9]">.large</span>
          </div>
          <div className="text-center font-marker text-[20px] text-[#69da7c]">0</div>
          <div className="text-center font-marker text-[20px] text-[#9874f9]">1</div>
          <div className="text-center font-marker text-[20px] text-[#4ca9f6]">2</div>
        </div>
        <div className="grid grid-cols-[108px_56px_68px_52px] h-[28px] items-center">
          <div className="pl-1.5 font-bold text-[11px] text-[#4ca9f6]">div div h1</div>
          <div className="text-center font-marker text-[20px] text-[#69da7c]">0</div>
          <div className="text-center font-marker text-[20px] text-[#9874f9]">0</div>
          <div className="text-center font-marker text-[20px] text-[#4ca9f6]">3</div>
        </div>
        <div className="absolute top-0 bottom-0 left-[108px] w-[2.5px] bg-[#858e95]" />
        <div className="absolute top-0 bottom-0 left-[164px] w-[2.5px] bg-[#858e95]" />
        <div className="absolute top-0 bottom-0 left-[232px] w-[2.5px] bg-[#858e95]" />
      </BeatFadeRise>

      <BeatWipe
        beatDurations={beatDurations}
        beat={4}
        className="font-marker absolute left-[90px] right-[90px] top-[614px] text-center text-[36px] text-[#fe912a] leading-[1.12]"
      >
        USE TYPE SELECTOR FOR GLOBAL STYLES &amp; CLASS
        <br />
        SELECTOR TO OVERRIDE FOR SPECIFIC STYLING
      </BeatWipe>
    </div>
  );
}

export function QuillLabScene({ beatDurations }: BeatSceneProps) {
  const frame = useCurrentFrame();
  const overrideStart = getBeatStartFrame(beatDurations, 1);
  const overrideActive = frame >= overrideStart;
  const overrideProgress = progressAt(frame, overrideStart, 12, EASE_OUT);
  const strikeProgress = progressAt(frame, overrideStart + 2, 10, EASE_OUT);
  const strikeOpacity = progressAt(frame, overrideStart + 2, 5, EASE_OUT);

  const headingColor = interpolateColors(overrideProgress, [0, 1], ["#212529", "#ffffff"]);
  const editorLineOpacity = interpolate(overrideProgress, [0, 1], [0.45, 1]);
  const editorHighlightAlpha = 0.15 * overrideProgress;
  const editorBadgeColor = interpolateColors(
    overrideProgress,
    [0, 1],
    [ZEN_COLORS.grey, ZEN_COLORS.green],
  );
  const winnerBadgeColor = interpolateColors(
    overrideProgress,
    [0, 1],
    [ZEN_COLORS.blue, ZEN_COLORS.green],
  );
  const classBoxBorder = interpolateColors(overrideProgress, [0, 1], ["#3f3f46", ZEN_COLORS.green]);
  const classBoxOpacity = interpolate(overrideProgress, [0, 1], [0.55, 1]);
  const typeBoxBorder = interpolateColors(overrideProgress, [0, 1], [ZEN_COLORS.blue, "#3f3f46"]);
  const globalPropColor = interpolateColors(
    strikeProgress,
    [0, 1],
    ["#ffffff", "rgba(249, 82, 82, 0.82)"],
  );
  const statusBannerBg = interpolateColors(
    overrideProgress,
    [0, 1],
    ["rgba(76, 169, 246, 0.14)", "rgba(105, 218, 124, 0.16)"],
  );

  return (
    <div className="relative w-full h-full">
      <BeatWipe
        beatDurations={beatDurations}
        beat={0}
        className="font-marker absolute left-0 right-0 top-[56px] text-center text-[46px] text-[#4ca9f6] leading-none"
      >
        REAL-WORLD APP: QUILL CTA &amp; DEVTOOLS
      </BeatWipe>

      <BeatFadeRise
        beatDurations={beatDurations}
        beat={0}
        className="absolute left-[52px] right-[52px] top-[134px] bottom-[56px] grid grid-cols-[480px_1fr] gap-[28px]"
      >
        <div className="border-[3px] border-[#858e95] bg-[#181818] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-700 pb-2.5 mb-4">
              <span className="font-code text-xs text-[#4ca9f6] font-bold">
                app.css — Quill Starter Project
              </span>
              <span className="font-marker text-base text-[#fe912a]">
                CLASS (0,1,0) &gt; TYPE (0,0,1)
              </span>
            </div>
            <div className="font-code text-[14.5px] leading-[1.56] text-zinc-300">
              <div className="text-zinc-500">/* GLOBAL HEADING TYPE SELECTOR (0, 0, 1) */</div>
              <div>
                <span className="tok-sel">h1, h2, h3, h4, h5</span>{" "}
                <span className="tok-brace">{"{"}</span>
              </div>
              <div className="pl-5">
                <span className="tok-prop">font-weight</span>:{" "}
                <span className="text-[#b5cea8]">700</span>;
              </div>
              <div className="pl-5">
                <span className="tok-prop">line-height</span>:{" "}
                <span className="text-[#b5cea8]">1.2</span>;
              </div>
              <div className="pl-5">
                <span className="tok-prop">letter-spacing</span>:{" "}
                <span className="text-[#b5cea8]">-2px</span>;
              </div>
              <div className="pl-5">
                <span className="tok-prop">color</span>:{" "}
                <span className="vscode-swatch-sm" style={{ backgroundColor: "#212529" }} />
                <span className="tok-val">#212529</span>;
              </div>
              <div>
                <span className="tok-brace">{"}"}</span>
              </div>

              <div className="mt-4 text-zinc-500">/* CTA SECTION CLASS OVERRIDE (0, 1, 0) */</div>
              <div>
                <span className="tok-sel">.cta-heading</span>{" "}
                <span className="tok-brace">{"{"}</span>
              </div>
              <div className="pl-5">
                <span className="tok-prop">margin-bottom</span>:{" "}
                <span className="text-[#b5cea8]">3rem</span>;
              </div>
              <div
                className="pl-5 flex items-center gap-2 py-0.5 rounded"
                style={{
                  backgroundColor: `rgba(105, 218, 124, ${editorHighlightAlpha.toFixed(4)})`,
                  opacity: editorLineOpacity,
                  color: overrideActive ? "#ffffff" : undefined,
                }}
              >
                <span
                  style={{
                    textDecoration: overrideActive ? "none" : "line-through",
                  }}
                >
                  <span className="tok-prop">color</span>:{" "}
                  <span className="vscode-swatch-sm" style={{ backgroundColor: "#ffffff" }} />
                  <span className="tok-val">#ffffff</span>;
                </span>
                <span className="font-marker text-sm ml-2" style={{ color: editorBadgeColor }}>
                  {overrideActive ? "← ACTIVE!" : "← DISABLED"}
                </span>
              </div>
              <div>
                <span className="tok-brace">{"}"}</span>
              </div>
            </div>
          </div>

          <div
            className="w-full py-2.5 px-4 rounded-lg border-2 font-code text-[13px] font-bold flex items-center justify-between"
            style={{
              backgroundColor: statusBannerBg,
              borderColor: winnerBadgeColor,
              color: winnerBadgeColor,
            }}
          >
            <span>
              {overrideActive ? ".cta-heading { color: #ffffff }" : "h2 { color: #212529 }"}
            </span>
            <span className="font-marker text-[18px] tracking-wide">
              {overrideActive ? "0, 1, 0 WINS" : "0, 0, 1 DEFAULT"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-[20px]">
          <div className="border-[3px] border-[#858e95] bg-white p-5 flex flex-col items-center justify-center h-[264px] relative">
            <span className="absolute top-3 left-4 font-code text-[11px] text-zinc-400">
              index.html — &lt;h2 class=&quot;cta-heading&quot;&gt;Get started now&lt;/h2&gt;
            </span>
            <div className="w-[520px] rounded-[18px] bg-[#339af0] py-9 px-6 text-center shadow-md mt-3">
              <div
                className="text-[36px] font-bold tracking-[-1px] leading-[1.2] mb-4"
                style={{ color: headingColor }}
              >
                Get started now
              </div>
              <span className="inline-block px-5 py-2 rounded-lg bg-[#9775fa] text-white font-semibold text-[14px]">
                Get started
              </span>
            </div>
          </div>

          <div className="border-[3px] border-[#858e95] bg-[#202124] p-5 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-zinc-700 pb-2">
              <span className="font-code text-xs text-zinc-300 font-bold">
                Chrome DevTools — Styles (&lt;h2.cta-heading&gt;)
              </span>
              <span className="font-marker text-lg" style={{ color: winnerBadgeColor }}>
                {overrideActive
                  ? "WINNER: .cta-heading (0, 1, 0)"
                  : "WINNER: h2 global type (0, 0, 1)"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 font-code text-[13px] pt-2 flex-1 items-stretch">
              <div
                className="rounded bg-zinc-900/90 p-3.5 border flex flex-col justify-center gap-1"
                style={{
                  borderColor: classBoxBorder,
                  opacity: classBoxOpacity,
                }}
              >
                <div className="flex justify-between text-zinc-400 text-[11px] mb-1">
                  <span>.cta-heading</span>
                  <span>app.css:246</span>
                </div>
                <div>
                  <span className="text-[#9cdcfe]">margin-bottom</span>: 3rem;
                </div>
                <div>
                  {overrideActive ? (
                    <>
                      <span className="text-[#9cdcfe]">color</span>:{" "}
                      <span className="vscode-swatch-sm" style={{ backgroundColor: "#ffffff" }} />
                      #ffffff;
                    </>
                  ) : (
                    <span className="text-zinc-500 italic">/* color property removed */</span>
                  )}
                </div>
              </div>

              <div
                className="rounded bg-zinc-900/90 p-3.5 border flex flex-col justify-center gap-1"
                style={{ borderColor: typeBoxBorder }}
              >
                <div className="flex justify-between text-zinc-400 text-[11px] mb-1">
                  <span>
                    h1, <strong className="text-white">h2</strong>, h3, h4, h5
                  </span>
                  <span>app.css:79</span>
                </div>
                <div>
                  <span className="text-[#9cdcfe]">font-weight</span>: 700;
                </div>
                <div>
                  <span
                    className="relative inline-block"
                    style={{
                      color: globalPropColor,
                      fontWeight: overrideActive ? 400 : 700,
                    }}
                  >
                    <span className="text-[#9cdcfe]">color</span>:{" "}
                    <span className="vscode-swatch-sm" style={{ backgroundColor: "#212529" }} />
                    #212529;
                    <span
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        top: "52%",
                        height: 2,
                        backgroundColor: ZEN_COLORS.red,
                        transformOrigin: "left center",
                        transform: `scaleX(${strikeProgress.toFixed(4)})`,
                        opacity: strikeOpacity,
                        pointerEvents: "none",
                      }}
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BeatFadeRise>
    </div>
  );
}
