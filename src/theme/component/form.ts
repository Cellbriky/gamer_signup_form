import { primitiveColor } from "../tokens/primitive/colors";
import { spacing } from "../tokens/primitive/spacing";
import { radius } from "../tokens/primitive/radius";
import { shadows } from "../tokens/primitive/shadow";
import { borderWidths, borderStyles } from "../tokens/primitive/border";
import { containerDimensions } from "../tokens/primitive/dimension";

export const formTokens = {
  // Form container
  container: {
    width: containerDimensions.form,
    maxWidth: "100%",
    padding: {
      xs: spacing[4],
      sm: spacing[5],
      md: spacing[6],
      lg: spacing[8],
    },
    background: primitiveColor.obsidian[850],
    border: `${borderWidths.thin} ${borderStyles.solid} ${primitiveColor.obsidian[600]}`,
    radius: radius.xl,
    shadow: shadows.md,
  },

  // Form heading
  heading: {
    fontSize: {
      xs: "1.5rem",
      md: "1.875rem",
    },
    fontWeight: 700,
    lineHeight: {
      xs: 1.3,
      md: 1.27,
    },
    color: primitiveColor.slate[50],
    marginBottom: spacing[2],
  },

  // Form description
  description: {
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: 1.6,
    color: primitiveColor.slate[300],
    marginBottom: spacing[6],
  },

  // Form sections
  section: {
    gap: {
      xs: spacing[5],
      md: spacing[6],
      lg: spacing[8],
    },
    marginBottom: spacing[8],
  },

  // Individual form fields
  fields: {
    gap: spacing[4],
    labelGap: spacing[2],
  },

  // Form validation
  validation: {
    error: {
      color: primitiveColor.coral[400],
      fontSize: "0.75rem",
      lineHeight: 1.5,
      marginTop: spacing[1],
    },
    success: {
      color: primitiveColor.lime[400],
      fontSize: "0.75rem",
      lineHeight: 1.5,
      marginTop: spacing[1],
    },
  },

  // Form actions
  actions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing[3],
    marginTop: spacing[6],
  },

  // Form divider
  divider: {
    width: "100%",
    height: borderWidths.thin,
    background: primitiveColor.obsidian[700],
    marginY: spacing[6],
  },

  // Form footer
  footer: {
    marginTop: spacing[6],
    fontSize: "0.875rem",
    lineHeight: 1.5,
    color: primitiveColor.slate[300],
  },
} as const;

export type FormTokens = typeof formTokens;
