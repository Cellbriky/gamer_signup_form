import { colors } from "../primitive/colors";

/**
 * Semantic Surface Tokens
 *
 * Maps the original Front-end Style Guide palette
 * to meaningful application roles.
 *
 * Primitive colors remain the single source of truth.
 */

/**
 * Background surfaces
 */
export const backgroundSurfaces = {
  page: colors.neutral[950],
  form: colors.neutral[900],
} as const;

/**
 * Text colors
 */
export const textSurfaces = {
  primary: colors.neutral[400],
  secondary: colors.neutral[500],
  hero: colors.neutral[100],
  button: colors.neutral[950],
} as const;

/**
 * Interactive surfaces
 */
export const interactiveSurfaces = {
  primary: colors.lime[500],
  secondary: colors.lime[700],
} as const;

/**
 * Feedback colors
 */
export const feedbackSurfaces = {
  error: colors.red[400],
  warning: colors.amber[400],
} as const;

/**
 * Border colors
 */
export const borderSurfaces = {
  subtle: colors.neutral[700],
  default: colors.neutral[600],
} as const;

/**
 * Overlay surfaces
 */
export const overlaySurfaces = {
  limeStrong: colors.transparent.limeAlpha60,
  limeSubtle: colors.transparent.limeAlpha40,
  navyStrong: colors.transparent.navyAlpha80,
  navySubtle: colors.transparent.navyAlpha60,
} as const;

/**
 * Combined semantic surface tokens
 */
export const surfaceTokens = {
  background: backgroundSurfaces,
  text: textSurfaces,
  interactive: interactiveSurfaces,
  feedback: feedbackSurfaces,
  border: borderSurfaces,
  overlay: overlaySurfaces,
} as const;

/**
 * Semantic token types
 */

export type SurfaceTokens = typeof surfaceTokens;
export type BackgroundSurface = keyof typeof backgroundSurfaces;
export type TextSurface = keyof typeof textSurfaces;
export type InteractiveSurface = keyof typeof interactiveSurfaces;
export type FeedbackSurface = keyof typeof feedbackSurfaces;
export type BorderSurface = keyof typeof borderSurfaces;
export type OverlaySurface = keyof typeof overlaySurfaces;
