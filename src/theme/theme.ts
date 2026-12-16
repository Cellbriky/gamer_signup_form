"use client";

import "./origin";
import { createTheme, type ThemeOptions } from "@mui/material/styles";
import { breakpoints } from "./tokens/primitive/breakpoints";
import { fontFamilies } from "./tokens/primitive/typographic";
import { typographyTokens } from "./tokens/semantic/typography";
import { surfaceTokens } from "./tokens/semantic/surface";

type TypographyVariantStyle = Exclude<
  NonNullable<ThemeOptions["typography"]>,
  (...args: never[]) => unknown
>["h1"];

type TypographyTokenInput = {
  fontFamily?: string;
  fontSize: string | number | Record<string, string | number>;
  fontWeight: number;
  lineHeight: string | number;
  letterSpacing?: string;
  textTransform?: string;
};

/* Convert semantic typographic tokens into sorted responsive media queries */
function createResponsiveTypography(
  token: TypographyTokenInput,
  fallbackFontFamily: string,
): NonNullable<TypographyVariantStyle> {
  const { fontSize, fontFamily, ...styles } = token;

  const responsiveFontSize: Record<string, string | number> =
    typeof fontSize === "object" ? fontSize : { xs: fontSize };

  const baseFontSize =
    typeof fontSize === "object"
      ? fontSize.xs ||
        fontSize.mobile ||
        (Object.values(fontSize)[0] as string | number)
      : fontSize;

  const responsiveStyles: Record<string, unknown> = {
    fontFamily: fontFamily ?? fallbackFontFamily,
    fontSize: baseFontSize,
    ...styles,
  };

  const resolvedBreakpoints = Object.entries(responsiveFontSize)
    .map(([key, size]) => {
      const cleanKey =
        key === "mobile"
          ? "xs"
          : key === "tablet"
            ? "md"
            : key === "desktop"
              ? "lg"
              : key;
      const minWidth = breakpoints[cleanKey as keyof typeof breakpoints];
      return { cleanKey, minWidth, size };
    })
    .filter((item) => item.cleanKey !== "xs" && item.minWidth !== undefined)
    .sort((a, b) => a.minWidth - b.minWidth);

  for (const { minWidth, size } of resolvedBreakpoints) {
    responsiveStyles[`@media (min-width: ${minWidth}px)`] = {
      fontSize: size,
    };
  }

  return responsiveStyles as NonNullable<TypographyVariantStyle>;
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
    border: surfaceTokens.border, // Now properly accessible via theme.palette.border
    overlay: surfaceTokens.overlay,
  },
  typography: {
    fontFamily: fontFamilies.jetbrains,
    displayXL: createResponsiveTypography(
      typographyTokens.displayXL,
      fontFamilies.orbitron,
    ),
    display: createResponsiveTypography(
      typographyTokens.display,
      fontFamilies.orbitron,
    ),
    h1: createResponsiveTypography(typographyTokens.h1, fontFamilies.orbitron),
    h2: createResponsiveTypography(typographyTokens.h2, fontFamilies.orbitron),
    h3: createResponsiveTypography(typographyTokens.h3, fontFamilies.jetbrains),
    h4: createResponsiveTypography(typographyTokens.h4, fontFamilies.jetbrains),
    h5: createResponsiveTypography(typographyTokens.h5, fontFamilies.jetbrains),
    h6: createResponsiveTypography(typographyTokens.h6, fontFamilies.jetbrains),
    bodyLarge: createResponsiveTypography(
      typographyTokens.bodyLarge,
      fontFamilies.jetbrains,
    ),
    body: createResponsiveTypography(
      typographyTokens.body,
      fontFamilies.jetbrains,
    ),
    bodySmall: createResponsiveTypography(
      typographyTokens.bodySmall,
      fontFamilies.jetbrains,
    ),
    caption: createResponsiveTypography(
      typographyTokens.caption,
      fontFamilies.jetbrains,
    ),
    overline: createResponsiveTypography(
      typographyTokens.overline,
      fontFamilies.jetbrains,
    ),
  },
});
