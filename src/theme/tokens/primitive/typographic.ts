/**
 * Primitive Typography Tokens
 *
 * Foundational typography values for the application.
 * Font sizes use rem to respect user font-size preferences.
 */

/**
 * Font Sizes (rem)
 * Conversion: px / 16
 */
export const fontSizes = {
  xs: "0.6875rem", // 11px
  sm: "0.75rem", // 12px
  md: "0.875rem", // 14px
  base: "1rem", // 16px
  lg: "1.125rem", // 18px
  xl: "1.25rem", // 20px
  "2xl": "1.5rem", // 24px
  "3xl": "1.75rem", // 28px
  "4xl": "1.875rem", // 30px
  "5xl": "2.25rem", // 36px
  "6xl": "2.5rem", // 40px
  "7xl": "3rem", // 48px
  "8xl": "3.5rem", // 56px
  "9xl": "4rem", // 64px
} as const;

/**
 * Font Weights
 */
export const fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

/**
 * Line Heights
 * Ratios are unitless.
 * Fixed line heights use rem.
 */
export const lineHeights = {
  displayXL: 1.125,
  display: 1.143,
  h1: 1.167,
  h2: 1.222,
  h3: 1.267,
  h4: 1.333,
  h5: 1.4,
  h6: 1.444,

  bodyLarge: "1.75rem", // 28px
  body: "1.5rem", // 24px
  bodySmall: "1.375rem", // 22px
  caption: "1.125rem", // 18px
  overline: "1rem", // 16px
} as const;

/**
 * Letter Spacing
 */
export const letterSpacing = {
  display: "-0.046875rem", // -0.75px
  heading: "-0.015625rem", // -0.25px
  normal: "normal",
  button: "0.0125rem", // 0.2px
  overline: "0.0625rem", // 1px
} as const;

/**
 * Typography Token Types
 */
export type FontSizeToken = keyof typeof fontSizes;
export type FontWeightToken = keyof typeof fontWeights;
export type LineHeightToken = keyof typeof lineHeights;
export type LetterSpacingToken = keyof typeof letterSpacing;
