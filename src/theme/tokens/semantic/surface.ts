import { primitiveColor } from "../primitive/colors";

/**
 * Semantic Surface Tokens
 * Aligned with MUI Theme configuration and Neoncore primitive colors.
 */
export const surfaceTokens = {
  background: {
    page: primitiveColor.obsidian[950], // #080B0F - Outer page canvas #06090E
    form: primitiveColor.obsidian[850], // #0B121A #0E1319 - Form & confirmation card container ("// HANDSHAKE COMPLETE")
    input: primitiveColor.obsidian[900], // #0A0E14 - Recessed default & valid input surface
    inputHover: primitiveColor.obsidian[800], // #111720 - Input hover & elevated surface
    inputError: primitiveColor.coral[950], // #1A1216 - Invalid input & error checkbox fill
    accentSubtle: primitiveColor.lime[950], // #D9FF59 #141D14 - Hexagonal status badge fill & success surface tint
  },

  text: {
    primary: primitiveColor.slate[50], // #F3F6F9 - Typed input values & active header Operator ID ("NeonRaider_99")
    secondary: primitiveColor.slate[300], // #9AA5B4 - Field labels, checkboxes, confirmation body copy ("Operator ... provisioned. Your account is ready.")
    hero: primitiveColor.slate[50], // #F3F6F9 - Display & card headings ("// JOIN THE NEXUS", "// HANDSHAKE COMPLETE")
    button: primitiveColor.obsidian[950], // #080B0F - High-contrast CTA label ("INITIALIZE ACCOUNT", "CONTINUE TO LOG IN") & checked checkbox checkmark
    muted: primitiveColor.slate[500], // #5A6575 - Placeholders, helper text, muted captions ("0/5 READY", "ALL REQUIRED", "OPERATOR ID")
    accent: primitiveColor.lime[400], // #C4F82A - Inline links ("Terms", "Log in"), inline callsign highlight ("NeonRaider_99"), "//" & ">" symbols
    success: primitiveColor.lime[400], // #C4F82A - Valid & completion status indicators ("5/5 READY", "STRONG", "PROVISIONED")
    error: primitiveColor.coral[400], // #E06C65 - Error validation messages & "WEAK" status text
  },

  interactive: {
    primary: primitiveColor.lime[400], // #C4F82A - Primary CTA buttons & checked checkbox fill
    primaryHover: primitiveColor.lime[300], // #D4FF4D - Primary CTA hover state
    primaryActive: primitiveColor.lime[500], // #9ECE1A - Primary CTA pressed state
    secondary: primitiveColor.obsidian[700], // #1E2733 - Secondary interactive elements
  },

  feedback: {
    success: primitiveColor.lime[400], // #C4F82A - Valid checkmarks, hex badge checkmark, & "STRONG" meter segments
    successSurface: primitiveColor.lime[950], // #141D14 - Hexagonal badge fill & subtle success surface tint
    error: primitiveColor.coral[400], // #E06C65 - Error warning triangle icons & "WEAK" meter segment
    errorSurface: primitiveColor.coral[950], // #1A1216 - Subtle danger surface tint
    warning: primitiveColor.amber[400], // #F5A623 - Medium password strength & caution states
    neutralTrack: primitiveColor.obsidian[500], // #252F3D - Inactive password strength segments
  },

  border: {
    subtle: primitiveColor.obsidian[700], // #1E2733 - Horizontal divider rules, default & valid input/checkbox borders
    card: primitiveColor.obsidian[600], // #232D3B #636A72 - Outer form & confirmation card border, input hover border
    accentCorner: primitiveColor.lime[400], // #C4F82A - L-shaped corner brackets & hexagonal status badge outline
    focus: primitiveColor.lime[400], // #C4F82A - Active focus border
    error: primitiveColor.coral[500], // #D96B66 - Invalid input & error checkbox border
  },

  overlay: {
    backdrop: primitiveColor.transparent.obsidianAlpha80, // rgba(8, 11, 15, 0.8)
    subtle: primitiveColor.transparent.obsidianAlpha60, // rgba(8, 11, 15, 0.6)
    accentGlow: primitiveColor.transparent.limeAlpha40, // rgba(196, 248, 42, 0.4)
    accentTint: primitiveColor.transparent.limeAlpha15, // rgba(196, 248, 42, 0.15)
    errorTint: primitiveColor.transparent.coralAlpha15, // rgba(224, 108, 101, 0.15)
  },
} as const;

export const neoncoreSurface = surfaceTokens;

export type SurfaceTokens = typeof surfaceTokens;
export type NeoncoreSurface = SurfaceTokens;
