/**
 * Primitive Border Tokens
 *
 * Defines reusable border properties for the application.
 *
 * Unit strategy:
 * - px: Precise border widths.
 */

/**
 * Border Widths
 */
export const borderWidths = {
  none: "0px",
  thin: "1px",
  medium: "2px",
  thick: "4px",
} as const;

/**
 * Border Styles
 */
export const borderStyles = {
  none: "none",
  solid: "solid",
  dashed: "dashed",
  dotted: "dotted",
} as const;

/**
 * Border Configurations
 *
 * Reusable border width and style combinations.
 */
export const borders = {
  none: `${borderWidths.none} ${borderStyles.none}`,
  thin: `${borderWidths.thin} ${borderStyles.solid}`,
  medium: `${borderWidths.medium} ${borderStyles.solid}`,
  thick: `${borderWidths.thick} ${borderStyles.solid}`,
} as const;

/**
 * Border Token Types
 */
export type BorderWidthToken = keyof typeof borderWidths;
export type BorderStyleToken = keyof typeof borderStyles;
export type BorderToken = keyof typeof borders;
