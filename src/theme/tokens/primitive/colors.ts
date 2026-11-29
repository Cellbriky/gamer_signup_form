/**
 * Primitive Color Tokens
 *
 * Source: Front-end Style Guide
 *
 * All color values are preserved in their
 * original HSL format.
 */

export const colors = {
  neutral: {
    950: "hsl(214 37% 4%)",
    900: "hsl(210 39% 7%)",
    800: "hsl(211 30% 13%)",
    700: "hsl(211 22% 24%)",
    600: "hsl(210 18% 42%)",
    500: "hsl(211 14% 50%)",
    400: "hsl(211 13% 55%)",
    300: "hsl(211 18% 68%)",
    100: "hsl(208 49% 92%)",
    50: "hsl(204 60% 97%)",
  },

  lime: {
    500: "hsl(77 90% 59%)",
    700: "hsl(77 67% 39%)",
  },

  red: {
    400: "hsl(4 100% 74%)",
  },

  amber: {
    400: "hsl(40 100% 65%)",
  },

  navy: {
    950: "hsl(214 60% 2%)",
  },

  transparent: {
    limeAlpha60: "hsl(77 90% 59% / 0.6)",
    limeAlpha40: "hsl(77 90% 59% / 0.4)",
    navyAlpha80: "hsl(214 60% 2% / 0.8)",
    navyAlpha60: "hsl(214 60% 2% / 0.6)",
  },
} as const;

/**
 * Color Token Types
 */

export type ColorFamily = keyof typeof colors;

export type ColorToken = {
  [Family in ColorFamily]: keyof (typeof colors)[Family];
}[ColorFamily];
