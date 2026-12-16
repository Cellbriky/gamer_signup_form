/**
 * Primitive Color Tokens
 * Base color palette derived from Neoncore UI hex values.
 */
export const primitiveColor = {
  obsidian: {
    950: "#080B0F", // canvas, brand.primaryText
    900: "#0A0E14", // background.input
    850: "#0E1319", // background.card
    800: "#111720", // background.inputHover
    700: "#1E2733", // border.subtle
    600: "#232D3B", // border.card
    500: "#252F3D", // status.neutralTrack
  },
  slate: {
    500: "#5A6575", // text.muted
    300: "#9AA5B4", // text.secondary
    50: "#F3F6F9", // text.primary
  },
  lime: {
    400: "#C4F82A", // brand.primary, border.accentCorner, border.focus, text.accent, status.success
    300: "#D4FF4D", // brand.primaryHover
  },
  coral: {
    500: "#D96B66", // border.error
    400: "#E06C65", // status.error
  },
  base: {
    transparent: "transparent",
    current: "currentColor",
  },
} as const;

export type PrimitiveColor = typeof primitiveColor;
export type ObsidianToken = keyof typeof primitiveColor.obsidian;
export type SlateToken = keyof typeof primitiveColor.slate;
export type LimeToken = keyof typeof primitiveColor.lime;
export type CoralToken = keyof typeof primitiveColor.coral;
