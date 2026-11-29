import {
  fontWeights,
  letterSpacing,
  lineHeights,
} from "../primitive/typographic";

/**
 * Semantic Typography Tokens
 *
 * Defines responsive typography roles for the application.
 *
 * Font sizes use rem for accessibility.
 * Line heights use unitless ratios or rem.
 */

/**
 * Responsive Display XL
 */
export const displayXL = {
  fontSize: {
    xs: "2.5rem", // 40px
    md: "3rem", // 48px
    lg: "3.5rem", // 56px
    xl: "4rem", // 64px
  },
  fontWeight: fontWeights.bold,
  lineHeight: lineHeights.displayXL,
  letterSpacing: letterSpacing.display,
} as const;

/**
 * Responsive Display
 */
export const display = {
  fontSize: {
    xs: "2.25rem", // 36px
    md: "3rem", // 48px
    lg: "3.5rem", // 56px
  },
  fontWeight: fontWeights.bold,
  lineHeight: lineHeights.display,
  letterSpacing: letterSpacing.display,
} as const;

/**
 * Heading 1
 */
export const h1 = {
  fontSize: {
    xs: "2rem", // 32px
    md: "2.5rem", // 40px
    lg: "3rem", // 48px
  },
  fontWeight: fontWeights.bold,
  lineHeight: lineHeights.h1,
  letterSpacing: letterSpacing.heading,
} as const;

/**
 * Heading 2
 */
export const h2 = {
  fontSize: {
    xs: "1.75rem", // 28px
    md: "2rem", // 32px
    lg: "2.25rem", // 36px
  },
  fontWeight: fontWeights.semibold,
  lineHeight: lineHeights.h2,
  letterSpacing: letterSpacing.heading,
} as const;

/**
 * Heading 3
 */
export const h3 = {
  fontSize: {
    xs: "1.5rem", // 24px
    md: "1.75rem", // 28px
    lg: "1.875rem", // 30px
  },
  fontWeight: fontWeights.semibold,
  lineHeight: lineHeights.h3,
  letterSpacing: letterSpacing.heading,
} as const;

/**
 * Heading 4
 */
export const h4 = {
  fontSize: {
    xs: "1.25rem", // 20px
    lg: "1.5rem", // 24px
  },
  fontWeight: fontWeights.semibold,
  lineHeight: lineHeights.h4,
} as const;

/**
 * Heading 5
 */
export const h5 = {
  fontSize: {
    xs: "1.125rem", // 18px
    lg: "1.25rem", // 20px
  },
  fontWeight: fontWeights.semibold,
  lineHeight: lineHeights.h5,
} as const;

/**
 * Heading 6
 */
export const h6 = {
  fontSize: {
    xs: "1rem", // 16px
    lg: "1.125rem", // 18px
  },
  fontWeight: fontWeights.semibold,
  lineHeight: lineHeights.h6,
} as const;

/**
 * Body Large
 */
export const bodyLarge = {
  fontSize: "1.125rem", // 18px
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.bodyLarge,
} as const;

/**
 * Body
 */
export const body = {
  fontSize: "1rem", // 16px
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.body,
} as const;

/**
 * Body Small
 */
export const bodySmall = {
  fontSize: "0.875rem", // 14px
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.bodySmall,
} as const;

/**
 * Caption
 */
export const caption = {
  fontSize: "0.75rem", // 12px
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.caption,
} as const;

/**
 * Overline
 */
export const overline = {
  fontSize: {
    xs: "0.6875rem", // 11px
    xl: "0.75rem", // 12px
  },
  fontWeight: fontWeights.semibold,
  lineHeight: lineHeights.overline,
  letterSpacing: letterSpacing.overline,
  textTransform: "uppercase",
} as const;

/**
 * Semantic Typography Collection
 */
export const typographyTokens = {
  displayXL,
  display,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  bodyLarge,
  body,
  bodySmall,
  caption,
  overline,
} as const;

/**
 * Semantic Typography Types
 */
export type TypographyVariant = keyof typeof typographyTokens;

export type TypographyToken = (typeof typographyTokens)[TypographyVariant];
