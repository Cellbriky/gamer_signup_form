"use client";

import "./origin";
import { createTheme, type ThemeOptions } from "@mui/material/styles";
import { breakpoints } from "./tokens/primitive/breakpoints";
import { fontFamilies } from "./tokens/primitive/typographic";
import { typographyTokens } from "./tokens/semantic/typography";
import { surfaceTokens } from "./tokens/semantic/surface";
import { pagePadding } from "./tokens/semantic/layout";
import {layoutTokens} from "./tokens/semantic/layout";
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

  type ResponsiveLayoutValue = string | number;

  type ResponsiveLayoutToken = Partial<
    Record<keyof typeof breakpoints, ResponsiveLayoutValue>
  >;

  type LayoutTokenInput = {
    [key: string]:
      | ResponsiveLayoutValue
      | ResponsiveLayoutToken
      | Record<string, ResponsiveLayoutValue>;
  };

  /**
   * Convert semantic layout tokens into responsive media queries.
   */
  function createResponsiveLayout(
    tokens: LayoutTokenInput,
  ): Record<string, unknown> {
    const responsiveLayout: Record<string, unknown> = {};

    for (const [property, value] of Object.entries(tokens)) {
      if (typeof value !== "object" || value === null) {
        responsiveLayout[property] = value;
        continue;
      }

      const baseValue =
        value.xs ??
        (value as Record<string, ResponsiveLayoutValue>).mobile ??
        Object.values(value)[0];

      if (baseValue !== undefined) {
        responsiveLayout[property] = baseValue;
      }

      const resolvedBreakpoints = Object.entries(value)
        .map(([key, layoutValue]) => {
          const cleanKey =
            key === "mobile"
              ? "xs"
              : key === "tablet"
                ? "md"
                : key === "desktop"
                  ? "lg"
                  : key;

          const minWidth = breakpoints[cleanKey as keyof typeof breakpoints];

          return { cleanKey, minWidth, value: layoutValue };
        })
        .filter((item) => item.cleanKey !== "xs" && item.minWidth !== undefined)
        .sort((a, b) => a.minWidth - b.minWidth);

      for (const { minWidth, value: layoutValue } of resolvedBreakpoints) {
        responsiveLayout[`@media (min-width: ${minWidth}px)`] = {
          ...(responsiveLayout[`@media (min-width: ${minWidth}px)`] as
            | Record<string, unknown>
            | undefined),
          [property]: layoutValue,
        };
      }
    }

    return responsiveLayout;
  }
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
  layout: layoutTokens,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: 'url("pattern-backdrop.svg")', // Path from your public folder or external URL
          backgroundSize: "cover",
          backgroundPosition: "left ",
          backgroundRepeat: "no-repeat",
          // backgroundAttachment: "fixed", // Optional: keeps image fixed while scrolling
        },
      },
    },
  },
  palette: {
    mode: "dark",
    background: {
      default: surfaceTokens.background.page,
      paper: surfaceTokens.background.form,
      input: surfaceTokens.background.input,
      inputHover: surfaceTokens.background.inputHover,
      inputError: surfaceTokens.background.inputError,
      accentSubtle: surfaceTokens.background.accentSubtle,
    },
    text: {
      primary: surfaceTokens.text.primary,
      secondary: surfaceTokens.text.secondary,
      disabled: surfaceTokens.text.muted,
      hero: surfaceTokens.text.hero,
      button: surfaceTokens.text.button,
      muted: surfaceTokens.text.muted,
      accent: surfaceTokens.text.accent,
      success: surfaceTokens.text.success,
      error: surfaceTokens.text.error,
    },
    primary: {
      main: surfaceTokens.interactive.primary,
      light: surfaceTokens.interactive.primaryHover,
      dark: surfaceTokens.interactive.primaryActive,
      contrastText: surfaceTokens.text.button,
    },
    secondary: {
      main: surfaceTokens.interactive.secondary,
      contrastText: surfaceTokens.text.primary,
    },
    success: {
      main: surfaceTokens.feedback.success,
      dark: surfaceTokens.feedback.successSurface,
      contrastText: surfaceTokens.text.button,
    },
    error: {
      main: surfaceTokens.feedback.error,
      dark: surfaceTokens.feedback.errorSurface,
      contrastText: surfaceTokens.text.primary,
    },
    warning: {
      main: surfaceTokens.feedback.warning,
      contrastText: surfaceTokens.text.button,
    },
    divider: surfaceTokens.border.subtle,
    border: surfaceTokens.border,
    overlay: surfaceTokens.overlay,
    feedback: surfaceTokens.feedback,
    surface: surfaceTokens,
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
