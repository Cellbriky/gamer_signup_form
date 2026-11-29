/**
 * Primitive Border Radius Tokens
 *
 * Defines reusable corner-radius values
 * for application components and layouts.
 *
 * Unit strategy:
 * - rem: Scalable corner rounding.
 * - 50%: Circular geometry.
 */

export const radius = {
  none: "0rem",
  xs: "0.125rem", // 2px
  sm: "0.25rem", // 4px
  md: "0.5rem", // 8px
  lg: "0.75rem", // 12px
  xl: "1rem", // 16px
  "2xl": "1.5rem", // 24px
  "3xl": "2rem", // 32px

  pill: "9999px",
  circle: "50%",
} as const;

/**
 * Border Radius Token Types
 */
export type RadiusToken = keyof typeof radius;

export type RadiusValue = (typeof radius)[RadiusToken];
