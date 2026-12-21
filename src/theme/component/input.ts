import { spacing } from "../tokens/primitive/spacing";
import { primitiveColor } from "../tokens/primitive/colors";
import { radius } from "../tokens/primitive/radius";
import { fixedDimensions } from "../tokens/primitive/dimension";
import { borderWidths } from "../tokens/primitive/border";

export const inputTokens = {
  dimensions: {
    height: {
      xs: fixedDimensions.controlSmall,
      sm: fixedDimensions.controlMedium,
      md: fixedDimensions.controlMedium,
      lg: fixedDimensions.controlMedium,
      xl: fixedDimensions.controlMedium,
    },

    padding: {
      horizontal: spacing[4],
      vertical: spacing[3],
    },

    textarea: {
      minHeight: "7.5rem",
      padding: spacing[3],
    },
  },

  typography: {
    fontSize: "var(--font-body)",
    fontWeight: 400,
    lineHeight: "1.5rem",
  },

  shape: {
    radius: radius.md,
    borderWidth: borderWidths.thin,
  },

  colors: {
    background: primitiveColor.obsidian[900],
    backgroundHover: primitiveColor.obsidian[800],
    backgroundError: primitiveColor.coral[950],
    foreground: primitiveColor.slate[50],
    placeholder: primitiveColor.slate[500],
    icon: primitiveColor.slate[300],
    iconSuccess: primitiveColor.lime[400],
    iconError: primitiveColor.coral[400],

    border: primitiveColor.obsidian[700],
    borderHover: primitiveColor.obsidian[600],

    focus: primitiveColor.lime[400],
    error: primitiveColor.coral[500],
    success: primitiveColor.lime[400],

    disabledBackground: primitiveColor.obsidian[850],
    disabledForeground: primitiveColor.slate[500],
  },

  label: {
    fontSize: "var(--font-body-sm)",
    fontWeight: 500,
    lineHeight: "1.375rem",
    color: primitiveColor.slate[300],
    accentColor: primitiveColor.lime[400],
    gap: spacing[2],
  },

  helperText: {
    fontSize: "var(--font-caption)",
    lineHeight: "1.125rem",
    color: primitiveColor.slate[500],
    marginTop: spacing[1],
  },

  errorText: {
    fontSize: "var(--font-caption)",
    lineHeight: "1.125rem",
    color: primitiveColor.coral[400],
    marginTop: spacing[1],
  },

  states: {
    default: {
      background: primitiveColor.obsidian[900],
      borderColor: primitiveColor.obsidian[700],
    },

    hover: {
      background: primitiveColor.obsidian[800],
      borderColor: primitiveColor.obsidian[600],
    },

    focus: {
      borderColor: primitiveColor.lime[400],
      outline: `${borderWidths.medium} solid ${primitiveColor.transparent.limeAlpha40}`,
      outlineOffset: "0px",
    },

    valid: {
      background: primitiveColor.obsidian[900],
      borderColor: primitiveColor.obsidian[700],
    },

    error: {
      background: primitiveColor.coral[950],
      borderColor: primitiveColor.coral[500],
      outline: `${borderWidths.medium} solid ${primitiveColor.transparent.coralAlpha15}`,
      outlineOffset: "0px",
    },

    disabled: {
      background: primitiveColor.obsidian[850],
      color: primitiveColor.slate[500],
      cursor: "not-allowed",
      opacity: 0.6,
    },
  },

  checkbox: {
    size: fixedDimensions.iconMedium,
    radius: radius.xs,
    borderWidth: borderWidths.thin,
    unchecked: {
      background: primitiveColor.obsidian[900],
      borderColor: primitiveColor.obsidian[700],
    },
    checked: {
      background: primitiveColor.lime[400],
      borderColor: primitiveColor.lime[400],
      checkmarkColor: primitiveColor.obsidian[950],
    },
    error: {
      background: primitiveColor.coral[950],
      borderColor: primitiveColor.coral[500],
    },
  },

  radio: {
    size: fixedDimensions.iconMedium,
    radius: radius.circle,
    borderWidth: borderWidths.thin,
  },

  transition: "all 200ms ease",
} as const;

export type InputTokens = typeof inputTokens;
