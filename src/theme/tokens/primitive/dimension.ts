/**
 * Primitive Dimension Tokens
 *
 * Defines reusable width and height values
 * for application layouts and UI components.
 *
 * Unit strategy:
 * - px: Precise fixed dimensions.
 * - rem: Dimensions that should scale with root font size.
 * - %: Fluid dimensions relative to parent containers.
 */

/**
 * Fixed Dimensions
 *
 * Suitable for precise UI elements and layout details.
 */
export const fixedDimensions = {
  iconSmall: "16px",
  iconMedium: "20px",
  iconLarge: "24px",

  controlSmall: "36px",
  controlMedium: "44px",
  controlLarge: "52px",

  sidebarWidth: "260px",
  headerHeight: "72px",
} as const;

/**
 * Container Dimensions
 *
 * Maximum widths for common layout containers.
 */
export const containerDimensions = {
  content: "48rem", // 768px
  form: "40rem", // 640px
  page: "80rem", // 1280px
  wide: "90rem", // 1440px
} as const;

/**
 * Fluid Dimensions
 *
 * Dimensions relative to the parent container.
 */
export const fluidDimensions = {
  full: "100%",
  half: "50%",
  auto: "auto",
} as const;

/**
 * Dimension Token Types
 */
export type FixedDimensionToken = keyof typeof fixedDimensions;

export type ContainerDimensionToken = keyof typeof containerDimensions;

export type FluidDimensionToken = keyof typeof fluidDimensions;
