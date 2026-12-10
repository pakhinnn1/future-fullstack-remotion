import { ZEN_FONTS } from "../../zen/tokens";

export const HJW_COLORS = {
  bg: "#1a1a1a",
  blue: "#3494f0",
  orange: "#fc7824",
  violet: "#805cfc",
  slate: "#7a8088",
  red: "#fc383c",
  green: "#4cd064",
  magenta: "#c044e4",
  lavender: "#dccdfd",
  purpleMid: "#9c7ef5",
  indigoStroke: "#5e3fe1",
  indigoInk: "#3b289e",
  skyFill: "#c0e0fc",
} as const;

export const HJW_FONTS = {
  brand: ZEN_FONTS.ui,
  brush: ZEN_FONTS.marker,
  hand: ZEN_FONTS.hand,
  code: ZEN_FONTS.code,
} as const;

export const HJW_TEXT_STYLES = {
  brand: {
    fontFamily: HJW_FONTS.brand,
    fontWeight: 800,
  },
  brush: {
    fontFamily: HJW_FONTS.brush,
    fontWeight: 400,
    letterSpacing: "0.018em",
  },
  hand: {
    fontFamily: HJW_FONTS.hand,
    fontWeight: 700,
    letterSpacing: "0.01em",
  },
  code: {
    fontFamily: HJW_FONTS.code,
    fontWeight: 400,
    fontVariantNumeric: "tabular-nums",
  },
  tabularReadout: {
    fontVariantNumeric: "tabular-nums",
  },
} as const;
