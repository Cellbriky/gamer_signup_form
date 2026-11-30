import { colors } from "../tokens/primitive/colors";
import { spacing } from "../tokens/primitive/spacing";
import { radius } from "../tokens/primitive/radius";
import { shadows } from "../tokens/primitive/shadow";
import { borderWidths, borderStyles } from "../tokens/primitive/border";

export const cardTokens = {
  // Card container
  container: {
    width: "100%",
    padding: {
      xs: spacing[4],
      sm: spacing[4],
      md: spacing[6],
      lg: spacing[6],
      xl: spacing[6],
    },
    background: colors.neutral[900],
    border: `${borderWidths.thin} ${borderStyles.solid} ${colors.neutral[800]}`,
    radius: radius.xl,
    shadow: shadows.none,
    transition:
      "background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease",
  },

  // Card variants
  variants: {
    default: {
      background: colors.neutral[900],
      border: `${borderWidths.thin} ${borderStyles.solid} ${colors.neutral[800]}`,
      shadow: shadows.none,
    },

    elevated: {
      background: colors.neutral[900],
      border: `${borderWidths.thin} ${borderStyles.solid} ${colors.neutral[800]}`,
      shadow: shadows.md,
    },

    outlined: {
      background: "transparent",
      border: `${borderWidths.thin} ${borderStyles.solid} ${colors.neutral[700]}`,
      shadow: shadows.none,
    },

    interactive: {
      background: colors.neutral[900],
      border: `${borderWidths.thin} ${borderStyles.solid} ${colors.neutral[800]}`,
      shadow: shadows.none,

      hover: {
        background: colors.neutral[800],
        borderColor: colors.lime[500],
        shadow: shadows.md,
      },
    },
  },

  // Card header
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing[3],
    marginBottom: spacing[4],
  },

  // Card title
  title: {
    fontSize: {
      xs: "1rem",
      md: "1.125rem",
    },
    fontWeight: 600,
    lineHeight: 1.5,
    color: colors.neutral[50],
  },

  // Card description
  description: {
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: 1.6,
    color: colors.neutral[300],
    marginTop: spacing[1],
  },

  // Card content
  content: {
    gap: spacing[4],
  },

  // Card footer
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing[3],
    marginTop: spacing[6],
    paddingTop: spacing[4],
    borderTop: `${borderWidths.thin} ${borderStyles.solid} ${colors.neutral[800]}`,
  },

  // Card image
  media: {
    width: "100%",
    borderRadius: radius.lg,
    objectFit: "cover",
  },
} as const;

export type CardTokens = typeof cardTokens;
export type CardVariant = keyof typeof cardTokens.variants;
