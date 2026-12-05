import {
  fontFamilies,
  fontWeights,
  letterSpacing,
  lineHeights,
} from "../primitive/typographic";

export const displayXL = {
  fontFamily: fontFamilies.orbitron,
  fontSize: { xs: "2.5rem", md: "3rem", lg: "3.5rem", xl: "4rem" },
  fontWeight: fontWeights.extrabold, // Matches orbitron-800.ttf
  lineHeight: lineHeights.displayXL,
  letterSpacing: letterSpacing.display,
} as const;

export const display = {
  fontFamily: fontFamilies.orbitron,
  fontSize: { xs: "2.25rem", md: "3rem", lg: "3.5rem" },
  fontWeight: fontWeights.extrabold, // Matches orbitron-800.ttf
  lineHeight: lineHeights.display,
  letterSpacing: letterSpacing.display,
} as const;

export const h1 = {
  fontFamily: fontFamilies.orbitron,
  fontSize: { xs: "2rem", md: "2.5rem", lg: "3rem" },
  fontWeight: fontWeights.extrabold,
  lineHeight: lineHeights.h1,
  letterSpacing: letterSpacing.heading,
} as const;

export const h2 = {
  fontFamily: fontFamilies.orbitron,
  fontSize: { xs: "1.75rem", md: "2rem", lg: "2.25rem" },
  fontWeight: fontWeights.extrabold,
  lineHeight: lineHeights.h2,
  letterSpacing: letterSpacing.heading,
} as const;

export const h3 = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: { xs: "1.5rem", md: "1.75rem", lg: "1.875rem" },
  fontWeight: fontWeights.bold, // Matches jetbrains-mono-700.ttf
  lineHeight: lineHeights.h3,
  letterSpacing: letterSpacing.heading,
} as const;

export const h4 = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: { xs: "1.25rem", lg: "1.5rem" },
  fontWeight: fontWeights.bold,
  lineHeight: lineHeights.h4,
} as const;

export const h5 = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: { xs: "1.125rem", lg: "1.25rem" },
  fontWeight: fontWeights.bold,
  lineHeight: lineHeights.h5,
} as const;

export const h6 = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: { xs: "1rem", lg: "1.125rem" },
  fontWeight: fontWeights.bold,
  lineHeight: lineHeights.h6,
} as const;

export const bodyLarge = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: "1.125rem",
  fontWeight: fontWeights.regular, // Matches jetbrains-mono-400.ttf
  lineHeight: lineHeights.bodyLarge,
} as const;

export const body = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: "1rem",
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.body,
} as const;

export const bodySmall = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: "0.875rem",
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.bodySmall,
} as const;

export const caption = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: "0.75rem",
  fontWeight: fontWeights.regular,
  lineHeight: lineHeights.caption,
} as const;

export const overline = {
  fontFamily: fontFamilies.jetbrains,
  fontSize: { xs: "0.6875rem", xl: "0.75rem" },
  fontWeight: fontWeights.bold,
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
