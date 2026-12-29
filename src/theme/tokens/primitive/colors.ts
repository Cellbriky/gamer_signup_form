/**
 * Primitive Color Tokens
 * Base color palette derived from Neoncore UI hex values.
 */
export const primitiveColor = {
  obsidian: {
    950: "#070A0F", // Page canvas, primary CTA button text, checked checkbox checkmark
    900: "#0B0E11", // Default & valid input field background
    850: "#0B121A", // Form & confirmation card container background
    800: "#111720", // Input hover / elevated surface
    700: "#626A74", // Subtle dividers, default & valid input/checkbox borders
    600: "#232D3B", // Card border, input hover border
    500: "#252F3D", // Inactive password strength segments, disabled icons
  },
  slate: {
    500: "#78828E", // Placeholders, helper text, muted captions ("0/5 READY", "ALL REQUIRED")
    300: "#C5CED8", // Field labels, secondary body copy ("Operator ... provisioned. Your account is ready."), password eye icon
    50: "#F3F6F9", // Main headings ("// JOIN THE NEXUS", "// HANDSHAKE COMPLETE"), typed input values, header Operator ID
  },

  lime: {
    950: "#141D14", // Hexagonal status badge fill ("// HANDSHAKE COMPLETE"), subtle success surface tint
    500: "#9ECE1A", // Pressed / active button state
    400: "#C4F82A", // Primary brand CTA, hex badge border & checkmark, "PROVISIONED" status, inline callsign highlight, corner brackets, "//", ">", links
    300: "#D4FF4D", // Primary CTA hover state
  },
  //
  amber: {
    400: "#F5A623", // Medium password strength & warning states
  },

  coral: {
    950: "#1A1216", // Invalid input & error checkbox subtle background fill
    500: "#D96B66", // Invalid input border, invalid checkbox border
    400: "#E06C65", // Error validation text, warning triangle icon, "WEAK" strength bar & label
  },

  transparent: {
    obsidianAlpha80: "rgba(8, 11, 15, 0.8)", // Modal / overlay backdrop
    obsidianAlpha60: "rgba(8, 11, 15, 0.6)", // Subtle surface overlay
    limeAlpha40: "rgba(196, 248, 42, 0.4)", // Input focus ring & accent glow
    limeAlpha15: "rgba(196, 248, 42, 0.15)", // Subtle neon tint / hover fill
    coralAlpha15: "rgba(224, 108, 101, 0.15)", // Error focus ring / subtle danger tint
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
export type AmberToken = keyof typeof primitiveColor.amber;
export type CoralToken = keyof typeof primitiveColor.coral;
export type TransparentToken = keyof typeof primitiveColor.transparent;
