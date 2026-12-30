"use client";

import "./origin";
import {
  createTheme,
  type CSSObject,
  type ThemeOptions,
} from "@mui/material/styles";
import { breakpoints } from "./tokens/primitive/breakpoints";
import { fontFamilies } from "./tokens/primitive/typographic";
import { typographyTokens } from "./tokens/semantic/typography";
import { surfaceTokens } from "./tokens/semantic/surface";
import { layoutTokens } from "./tokens/semantic/layout";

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

type ResponsiveLayoutInput = Partial<
  Record<keyof typeof breakpoints, string | number>
>;

type LayoutCSSProperty =
  | "padding"
  | "paddingInline"
  | "paddingBlock"
  | "gap"
  | "rowGap";

/* Deep-merge multiple responsive CSSObjects without overwriting @media keys */
export function mergeLayout(...styles: CSSObject[]): CSSObject {
  const merged: Record<string, unknown> = {};

  for (const style of styles) {
    for (const [key, value] of Object.entries(style)) {
      if (
        key.startsWith("@media") &&
        typeof merged[key] === "object" &&
        merged[key] !== null &&
        typeof value === "object" &&
        value !== null
      ) {
        merged[key] = {
          ...(merged[key] as Record<string, unknown>),
          ...(value as Record<string, unknown>),
        };
      } else {
        merged[key] = value;
      }
    }
  }

  return merged as CSSObject;
}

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

/* Convert semantic layout tokens into sorted responsive media queries */
function createResponsiveLayout(
  token: ResponsiveLayoutInput,
  cssProperty: LayoutCSSProperty,
): CSSObject {
  const baseValue =
    token.xs ?? (Object.values(token)[0] as string | number | undefined);

  const responsiveStyles: CSSObject = {
    [cssProperty]: baseValue,
  };

  const resolvedBreakpoints = Object.entries(token)
    .map(([key, value]) => {
      const minWidth = breakpoints[key as keyof typeof breakpoints];
      return { key, minWidth, value };
    })
    .filter((item) => item.key !== "xs" && item.minWidth !== undefined)
    .sort((a, b) => a.minWidth - b.minWidth);

  for (const { minWidth, value } of resolvedBreakpoints) {
    responsiveStyles[`@media (min-width: ${minWidth}px)`] = {
      [cssProperty]: value,
    };
  }

  return responsiveStyles;
}

const pagePadding = createResponsiveLayout(
  layoutTokens.pagePadding,
  "paddingInline",
);
const pagePaddingBlock = createResponsiveLayout(
  layoutTokens.pagePaddingBlock,
  "paddingBlock",
);

/**
 * MUI Theme Configuration
 */
export const theme = createTheme({
  cssVariables: true,
  breakpoints: {
    values: breakpoints,
  },
  layout: {
    pagePadding,
    pagePaddingBlock,
    pageInset: mergeLayout(pagePadding, pagePaddingBlock),
    gridGap: createResponsiveLayout(layoutTokens.gridGap, "gap"),
    blockGap: createResponsiveLayout(layoutTokens.blockGap, "gap"),
    sectionGap: createResponsiveLayout(layoutTokens.sectionGap, "gap"),
    cardPadding: createResponsiveLayout(layoutTokens.cardPadding, "padding"),
    formGap: createResponsiveLayout(layoutTokens.formGap, "rowGap"),
    heroPadding: createResponsiveLayout(
      layoutTokens.heroPadding,
      "padding", // Use "padding" for hero sections to apply both vertical and horizontal padding
    ),
    buttonGroupGap: createResponsiveLayout(layoutTokens.buttonGroupGap, "gap"),
    microSpacing: layoutTokens.microSpacing,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (themeParam) => ({
        body: {
          backgroundImage: 'url("/pattern-backdrop.svg")',
          backgroundSize: "cover",
          backgroundPosition: "left",
          backgroundRepeat: "no-repeat",
          ...themeParam.layout.pageInset,
          // backgroundAttachment: "fixed", // Optional: keeps image fixed while scrolling
        },
      }),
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
    fontFamily: fontFamilies.body,
    displayXL: createResponsiveTypography(
      typographyTokens.displayXL,
      fontFamilies.heading,
    ),
    display: createResponsiveTypography(
      typographyTokens.display,
      fontFamilies.heading,
    ),
    h1: createResponsiveTypography(typographyTokens.h1, fontFamilies.heading),
    h2: createResponsiveTypography(typographyTokens.h2, fontFamilies.heading),
    h3: createResponsiveTypography(typographyTokens.h3, fontFamilies.body),
    h4: createResponsiveTypography(typographyTokens.h4, fontFamilies.body),
    h5: createResponsiveTypography(typographyTokens.h5, fontFamilies.body),
    h6: createResponsiveTypography(typographyTokens.h6, fontFamilies.body),
    bodyLarge: createResponsiveTypography(
      typographyTokens.bodyLarge,
      fontFamilies.body,
    ),
    body: createResponsiveTypography(
      typographyTokens.body,
      fontFamilies.body,
    ),
    bodySmall: createResponsiveTypography(
      typographyTokens.bodySmall,
      fontFamilies.body,
    ),
    caption: createResponsiveTypography(
      typographyTokens.caption,
      fontFamilies.body,
    ),
    overline: createResponsiveTypography(
      typographyTokens.overline,
      fontFamilies.body,
    ),
  },
});
