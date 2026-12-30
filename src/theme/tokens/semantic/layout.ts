/**
 * Semantic Layout Tokens
 *
 * Defines responsive spacing roles for application layouts.
 *
 * All spacing values use rem for scalability.
 *
 * Base conversion:
 * 1rem = 16px (default browser root font size)
 */

import {spacing} from "../primitive/spacing";

/**
 * Outer Page Margins
 *
 * Horizontal spacing between the viewport
 * and the main page content.
 */
/**
 * Outer Page Block Padding
 *
 * Vertical spacing between the top/bottom viewport edges
 * (or global header/footer) and main page content.
 */
export const pagePaddingBlock = {
  xs: spacing[6],  // 24px (vs 16px inline — ensures clear separation from mobile headers)
  sm: spacing[8],  // 32px (vs 24px inline)
  md: spacing[8],  // 32px (vs 32px inline)
  lg: spacing[10], // 40px (vs 48px inline)
  xl: spacing[12], // 48px (vs 64px inline)
} as const;
export const pagePadding = {
  xs: spacing[4], // 16px
  sm: spacing[6], // 24px
  md: spacing[8], // 32px
  lg: spacing[12], // 48px
  xl: spacing[16], // 64px
} as const;

/**
 * Grid Gutter
 *
 * Horizontal and vertical spacing between
 * grid columns and layout items.
 */
export const gridGap = {
  xs: spacing[4], // 16px
  md: spacing[6], // 24px
  xl: spacing[8], // 32px
} as const;

/**
 * Layout Block Gap
 *
 * Spacing between related layout blocks.
 */
export const blockGap = {
  xs: spacing[4], // 16px
  sm: spacing[6], // 24px
  md: spacing[8], // 32px
  lg: spacing[10], // 40px
  xl: spacing[12], // 48px
} as const;

/**
 * Macro Section Gap
 *
 * Spacing between major page sections.
 */
export const sectionGap = {
  xs: spacing[8], // 32px
  sm: spacing[10], // 40px
  md: spacing[12], // 48px
  lg: spacing[16], // 64px
  xl: spacing[20], // 80px
} as const;

/**
 * Card Padding
 *
 * Internal spacing between card content
 * and its boundaries.
 */
export const cardPadding = {
  xs: spacing[4], // 16px
  sm: spacing[6], // 24px
} as const;

/**
 * Form Gap
 *
 * Vertical spacing between form fields.
 */
export const formGap = {
  xs: spacing[4], // 16px
  md: spacing[6], // 24px
} as const;

/**
 * Hero Padding
 *
 * Internal spacing for prominent hero sections.
 */
export const heroPadding = {
  xs: spacing[12], // 48px
  md: spacing[16], // 64px
  xl: spacing[24], // 96px
} as const;

/**
 * Micro Spacing
 *
 * Small spacing relationships between
 * closely related interface elements.
 */
export const microSpacing = {
  inlineIconText: spacing[1], // 4px
  labelInput: spacing[2], // 8px
  buttonIconText: spacing[2], // 8px
} as const;

/**
 * Button Group Gap
 *
 * Spacing between adjacent buttons.
 */
export const buttonGroupGap = {
  xs: spacing[2], // 8px
  sm: spacing[3], // 12px
  lg: spacing[4], // 16px
} as const;

/**
 * Semantic Layout Collection
 */
export const layoutTokens = {
  pagePadding,
  gridGap,
  blockGap,
  sectionGap,
  cardPadding,
  formGap,
  heroPadding,
  microSpacing,
  buttonGroupGap,
  pagePaddingBlock,
} as const;

/**
 * Semantic Layout Types
 */
export type LayoutToken = keyof typeof layoutTokens;

export type LayoutTokenValue = (typeof layoutTokens)[LayoutToken];
