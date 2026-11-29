/**
 * Application Responsive Breakpoints
 *
 * Defines the minimum viewport widths for each
 * responsive layout breakpoint.
 *
 * XS: Small Mobile    (0px - 479px)
 * SM: Large Mobile   (480px - 767px)
 * MD: Tablet         (768px - 1023px)
 * LG: Laptop         (1024px - 1439px)
 * XL: Desktop        (1440px and above)
 */

export const breakpoints = {
  xs: 0,
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1440,
} as const;

/**
 * Breakpoint key type.
 * Provides strict TypeScript typing.
 */
export type Breakpoint = keyof typeof breakpoints;

/**
 * Breakpoint values type.
 */
export type BreakpointValues = typeof breakpoints;
