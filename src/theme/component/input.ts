import { spacing } from "../tokens/primitive/spacing";
import { colors } from "../tokens/primitive/colors";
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
    background: colors.neutral[950],
    foreground: colors.neutral[100],
    placeholder: colors.neutral[500],

    border: colors.neutral[700],
    borderHover: colors.neutral[600],

    focus: colors.lime[500],
    error: colors.red[400],
    success: colors.lime[500],

    disabledBackground: colors.neutral[800],
    disabledForeground: colors.neutral[500],
  },

  label: {
    fontSize: "var(--font-body-sm)",
    fontWeight: 500,
    lineHeight: "1.375rem",
    color: colors.neutral[100],
    gap: spacing[2],
  },

  helperText: {
    fontSize: "var(--font-caption)",
    lineHeight: "1.125rem",
    color: colors.neutral[400],
    marginTop: spacing[1],
  },

  errorText: {
    fontSize: "var(--font-caption)",
    lineHeight: "1.125rem",
    color: colors.red[400],
    marginTop: spacing[1],
  },

  states: {
    default: {
      borderColor: colors.neutral[700],
    },

    hover: {
      borderColor: colors.neutral[600],
    },

    focus: {
      borderColor: colors.lime[500],
      outline: `${borderWidths.medium} solid ${colors.transparent.limeAlpha40}`,
      outlineOffset: "0px",
    },

    error: {
      borderColor: colors.red[400],
    },

    disabled: {
      background: colors.neutral[800],
      color: colors.neutral[500],
      cursor: "not-allowed",
      opacity: 0.6,
    },
  },

  checkbox: {
    size: fixedDimensions.iconMedium,
    radius: radius.xs,
    borderWidth: borderWidths.thin,
  },

  radio: {
    size: fixedDimensions.iconMedium,
    radius: radius.circle,
    borderWidth: borderWidths.thin,
  },

  transition: "all 200ms ease",
} as const;
