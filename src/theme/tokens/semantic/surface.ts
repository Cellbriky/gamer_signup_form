import { primitiveColor } from "../primitive/colors";

/**
 * Semantic Surface Tokens
 * Aligned with MUI Theme configuration and Neoncore primitive colors.
 */
export const surfaceTokens = {
  background: {
    page: primitiveColor.obsidian[950], // '#080B0F' - Main page background (palette.background.default)
    form: primitiveColor.obsidian[850], // '#0E1319' - Form card container (palette.background.paper)
    input: primitiveColor.obsidian[900], // '#0A0E14' - Text field fill
    inputHover: primitiveColor.obsidian[800], // '#111720' - Subtle interactive surface elevation
  },

  text: {
    primary: primitiveColor.slate[50], // '#F3F6F9' - Main headings & active input values
    secondary: primitiveColor.slate[300], // '#9AA5B4' - Labels, subtitles, body copy
    hero: primitiveColor.slate[50], // '#F3F6F9' - Hero display headings ("// JOIN THE NEXUS")
    button: primitiveColor.obsidian[950], // '#080B0F' - High-contrast text inside primary CTA
    muted: primitiveColor.slate[500], // '#5A6575' - Placeholders
    accent: primitiveColor.lime[400], // '#C4F82A' - Inline links & Operator ID
  },

  interactive: {
    primary: primitiveColor.lime[400], // '#C4F82A' - Primary CTA & active accents
    primaryHover: primitiveColor.lime[300], // '#D4FF4D' - Primary CTA hover state
    secondary: primitiveColor.obsidian[700], // '#1E2733' - Secondary interactive surfaces
  },

  feedback: {
    success: primitiveColor.lime[400], // '#C4F82A' - Validated checkmarks, strong bar, "5/5 READY"
    error: primitiveColor.coral[400], // '#E06C65' - Error alerts & weak password bar
    warning: primitiveColor.coral[500], // '#D96B66' - Warning highlights & error borders
    neutralTrack: primitiveColor.obsidian[500], // '#252F3D' - Unfilled password strength segments
  },

  border: {
    subtle: primitiveColor.obsidian[700], // '#1E2733' - Default input & divider borders
    card: primitiveColor.obsidian[600], // '#232D3B' - Main container frame
    accentCorner: primitiveColor.lime[400], // '#C4F82A' - Top-left & bottom-right L-brackets
    focus: primitiveColor.lime[400], // '#C4F82A' - Active/valid highlight border
    error: primitiveColor.coral[500], // '#D96B66' - Validation error input border
  },

  overlay: {
    backdrop: "rgba(8, 11, 15, 0.80)", // Modal / dialog scrim
    subtle: "rgba(14, 19, 25, 0.60)", // Elevated panel tint
    accentGlow: "rgba(196, 248, 42, 0.08)", // Subtle neon lime focus glow
  },
} as const;

export const neoncoreSurface = surfaceTokens;

export type SurfaceTokens = typeof surfaceTokens;
export type NeoncoreSurface = SurfaceTokens;
