import { colors } from "../tokens/primitive/colors";
import { spacing } from "../tokens/primitive/spacing";
import { radius } from "../tokens/primitive/radius";
import { shadows } from "../tokens/primitive/shadow";
import { borderWidths, borderStyles } from "../tokens/primitive/border";
import { fixedDimensions } from "../tokens/primitive/dimension";

export const buttonTokens = {
  // Button dimensions and responsive sizing
  size: {
    sm: {
      minHeight: fixedDimensions.controlSmall,
      padding: {
        xs: `${spacing[2]} ${spacing[4]}`,
        sm: `${spacing[3]} ${spacing[5]}`,
        md: `${spacing[3]} ${spacing[6]}`,
        lg: `${spacing[4]} 1.75rem`,
        xl: `${spacing[4]} ${spacing[8]}`,
      },
      fontSize: "0.875rem",
    },

    md: {
      minHeight: fixedDimensions.controlMedium,
      padding: {
        xs: `${spacing[2]} ${spacing[4]}`,
        sm: `${spacing[3]} ${spacing[5]}`,
        md: `${spacing[3]} ${spacing[6]}`,
        lg: `${spacing[4]} 1.75rem`,
        xl: `${spacing[4]} ${spacing[8]}`,
      },
      fontSize: "1rem",
    },

    lg: {
      minHeight: fixedDimensions.controlLarge,
      padding: {
        xs: `${spacing[2]} ${spacing[4]}`,
        sm: `${spacing[3]} ${spacing[5]}`,
        md: `${spacing[3]} ${spacing[6]}`,
        lg: `${spacing[4]} 1.75rem`,
        xl: `${spacing[4]} ${spacing[8]}`,
      },
      fontSize: "1rem",
    },

    compact: {
      minHeight: fixedDimensions.controlSmall,
      padding: {
        xs: `${spacing[1]} ${spacing[3]}`,
        sm: `${spacing[2]} ${spacing[4]}`,
        md: `${spacing[2]} ${spacing[4]}`,
        lg: `${spacing[3]} ${spacing[5]}`,
        xl: `${spacing[3]} ${spacing[5]}`,
      },
      fontSize: "0.875rem",
    },
  },

  // Typography
  typography: {
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: "0.0125rem",
    textTransform: "none" as const,
  },

  // Shared shape
  shape: {
    radius: radius.md,
    borderWidth: borderWidths.thin,
    borderStyle: borderStyles.solid,
  },

  // Icon and text spacing
  icon: {
    size: fixedDimensions.iconMedium,
    gap: spacing[2],
  },

  // Button variants
  variants: {
    primary: {
      background: colors.lime[500],
      color: colors.neutral[950],
      border: "transparent",

      hover: {
        background: colors.lime[700],
      },

      active: {
        background: colors.lime[700],
      },
    },

    secondary: {
      background: colors.neutral[800],
      color: colors.neutral[50],
      border: `${borderWidths.thin} ${borderStyles.solid} ${colors.neutral[700]}`,

      hover: {
        background: colors.neutral[700],
      },

      active: {
        background: colors.neutral[800],
      },
    },

    outlined: {
      background: "transparent",
      color: colors.lime[500],
      border: `${borderWidths.thin} ${borderStyles.solid} ${colors.lime[500]}`,

      hover: {
        background: colors.transparent.limeAlpha40,
      },

      active: {
        background: colors.transparent.limeAlpha60,
      },
    },

    ghost: {
      background: "transparent",
      color: colors.neutral[100],
      border: "transparent",

      hover: {
        background: colors.neutral[800],
      },

      active: {
        background: colors.neutral[700],
      },
    },

    danger: {
      background: colors.red[400],
      color: colors.neutral[950],
      border: "transparent",

      hover: {
        background: colors.red[400],
      },

      active: {
        background: colors.red[400],
      },
    },
  },

  // Interaction states
  states: {
    disabled: {
      opacity: 0.5,
      cursor: "not-allowed",
    },

    focus: {
      outline: `${borderWidths.medium} solid ${colors.lime[500]}`,
      outlineOffset: "2px",
    },

    loading: {
      cursor: "progress",
      opacity: 0.8,
    },
  },

  // Layout
  layout: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[2],
    width: "fit-content",
  },

  // Responsive spacing between adjacent buttons
  group: {
    gap: {
      xs: spacing[2],
      sm: spacing[3],
      md: spacing[3],
      lg: spacing[4],
      xl: spacing[4],
    },
  },

  // Animation
  transition:
    "background-color 200ms ease, color 200ms ease, border-color 200ms ease, box-shadow 200ms ease",
} as const;

export type ButtonTokens = typeof buttonTokens;
export type ButtonVariant = keyof typeof buttonTokens.variants;
export type ButtonSize = keyof typeof buttonTokens.size;
