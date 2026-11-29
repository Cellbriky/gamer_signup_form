"use client";

import "./origin"; // 🌟 Side-effect import to register your external types
import { createTheme, CSSObject } from "@mui/material/styles";
import { breakpoints } from "./tokens/primitive/breakpoints";
import { typographyTokens } from "./tokens/semantic/typography";
import { surfaceTokens } from "./tokens/semantic/surface";

const fontFamilies = {
  heading: "var(--font-orbitron)",
  body: "var(--font-jetbrains)",
} as const;

type TypographyTokenInput = {
  fontSize: string | number | Record<string, string | number>;
  fontWeight: number;
  lineHeight: string | number;
  letterSpacing?: string;
  textTransform?: string;
};

/* Convert semantic typographic tokens into fluid responsive media queries */
function createResponsiveTypography(
  token: TypographyTokenInput,
  fontFamily: string,
): CSSObject {
  const { fontSize, ...styles } = token;

  const responsiveFontSize: Record<string, string | number> =
    typeof fontSize === "object" ? fontSize : { xs: fontSize };

  const baseFontSize =
    typeof fontSize === "object"
      ? fontSize.xs ||
        fontSize.mobile ||
        (Object.values(fontSize)[0] as string | number)
      : fontSize;

  const responsiveStyles: CSSObject = {
    fontFamily,
    fontSize: baseFontSize,
    ...styles,
  };

  Object.entries(responsiveFontSize).forEach(([breakpointKey, size]) => {
    let cleanKey = breakpointKey;
    if (cleanKey === "mobile") cleanKey = "xs";
    if (cleanKey === "tablet") cleanKey = "md";
    if (cleanKey === "desktop") cleanKey = "lg";

    if (cleanKey === "xs") return;

    const breakpointValue = breakpoints[cleanKey as keyof typeof breakpoints];

    if (breakpointValue !== undefined) {
      responsiveStyles[`@media (min-width: ${breakpointValue}px)`] = {
        fontSize: size,
      };
    }
  });

  return responsiveStyles;
}

/**
 * MUI Theme Configuration
 */
export const theme = createTheme({
  cssVariables: true,
  breakpoints: {
    values: breakpoints,
  },
  palette: {
    background: {
      default: surfaceTokens.background.page,
      paper: surfaceTokens.background.form,
    },
    text: {
      primary: surfaceTokens.text.primary,
      secondary: surfaceTokens.text.secondary,
      hero: surfaceTokens.text.hero,
      button: surfaceTokens.text.button,
    },
    primary: {
      main: surfaceTokens.interactive.primary,
    },
    secondary: {
      main: surfaceTokens.interactive.secondary,
    },
    error: {
      main: surfaceTokens.feedback.error,
    },
    warning: {
      main: surfaceTokens.feedback.warning,
    },
    divider: surfaceTokens.border.subtle,
    overlay: surfaceTokens.overlay,
  },
  typography: {
    fontFamily: fontFamilies.body,
    displayXL: createResponsiveTypography(
      typographyTokens.displayXL,
      fontFamilies.heading,
    ),
    display: createResponsiveTypography(
      typographyTokens.display,
      fontFamilies.heading,
    ),
    bodyLarge: createResponsiveTypography(
      typographyTokens.bodyLarge,
      fontFamilies.body,
    ),
    body: createResponsiveTypography(typographyTokens.body, fontFamilies.body),
    bodySmall: createResponsiveTypography(
      typographyTokens.bodySmall,
      fontFamilies.body,
    ),
  },
});

export default theme;
