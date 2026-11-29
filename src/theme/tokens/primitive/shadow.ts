/**
 * Primitive Shadow Tokens
 *
 * Defines reusable shadow values for the application.
 *
 * Unit strategy:
 * - px: Precise shadow offsets, blur, and spread.
 * - rgba: Controls shadow transparency.
 */

export const shadows = {
  none: "none",

  xs: "0px 1px 2px rgba(0, 0, 0, 0.05)",

  sm: "0px 1px 3px rgba(0, 0, 0, 0.10), 0px 1px 2px rgba(0, 0, 0, 0.06)",

  md: "0px 4px 6px -1px rgba(0, 0, 0, 0.10), 0px 2px 4px -2px rgba(0, 0, 0, 0.10)",

  lg: "0px 10px 15px -3px rgba(0, 0, 0, 0.10), 0px 4px 6px -4px rgba(0, 0, 0, 0.10)",

  xl: "0px 20px 25px -5px rgba(0, 0, 0, 0.10), 0px 8px 10px -6px rgba(0, 0, 0, 0.10)",

  "2xl": "0px 25px 50px -12px rgba(0, 0, 0, 0.25)",

  inner: "inset 0px 2px 4px rgba(0, 0, 0, 0.06)",
} as const;

/**
 * Shadow Token Type
 */
export type ShadowToken = keyof typeof shadows;

/**
 * Shadow Value Type
 */
export type ShadowValue = (typeof shadows)[ShadowToken];
