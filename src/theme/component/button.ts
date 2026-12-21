import { primitiveColor } from "../tokens/primitive/colors";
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
      background: primitiveColor.lime[400],
      color: primitiveColor.obsidian[950],
      border: primitiveColor.base.transparent,

      hover: {
        background: primitiveColor.lime[300],
      },

      active: {
        background: primitiveColor.lime[500],
      },
    },

    secondary: {
      background: primitiveColor.obsidian[800],
      color: primitiveColor.slate[50],
      border: `${borderWidths.thin} ${borderStyles.solid} ${primitiveColor.obsidian[700]}`,

      hover: {
        background: primitiveColor.obsidian[700],
      },

      active: {
        background: primitiveColor.obsidian[800],
      },
    },

    outlined: {
      background: primitiveColor.base.transparent,
      color: primitiveColor.lime[400],
      border: `${borderWidths.thin} ${borderStyles.solid} ${primitiveColor.lime[400]}`,

      hover: {
        background: primitiveColor.transparent.limeAlpha15,
      },

      active: {
        background: primitiveColor.transparent.limeAlpha40,
      },
    },

    ghost: {
      background: primitiveColor.base.transparent,
      color: primitiveColor.slate[300],
      border: primitiveColor.base.transparent,

      hover: {
        background: primitiveColor.obsidian[800],
      },

      active: {
        background: primitiveColor.obsidian[700],
      },
    },

    danger: {
      background: primitiveColor.coral[400],
      color: primitiveColor.obsidian[950],
      border: primitiveColor.base.transparent,

      hover: {
        background: primitiveColor.coral[500],
      },

      active: {
        background: primitiveColor.coral[500],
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
      outline: `${borderWidths.medium} solid ${primitiveColor.lime[400]}`,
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
