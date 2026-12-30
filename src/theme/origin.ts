import "@mui/material/styles";
import "@mui/material/Typography";
import type { CSSObject } from "@mui/material/styles";
import { surfaceTokens, type SurfaceTokens } from "./tokens/semantic/surface";
import { microSpacing } from "./tokens/semantic/layout";

// Config layout interface extensions
export interface ThemeLayout {
  pagePadding: CSSObject;
  pagePaddingBlock: CSSObject;
  gridGap: CSSObject;
  blockGap: CSSObject;
  sectionGap: CSSObject;
  cardPadding: CSSObject;
  formGap: CSSObject;
  heroPadding: CSSObject;
  buttonGroupGap: CSSObject;
  pageInset: CSSObject;
  microSpacing: typeof microSpacing;
}

export type ThemeLayoutOptions = Partial<ThemeLayout>;

declare module "@mui/material/styles" {
  interface Theme {
    layout: ThemeLayout;
  }

  interface ThemeOptions {
    layout?: ThemeLayoutOptions;
  }

  interface Palette {
    border: typeof surfaceTokens.border;
    overlay: typeof surfaceTokens.overlay;
    feedback: typeof surfaceTokens.feedback;
    surface: SurfaceTokens;
  }

  interface PaletteOptions {
    border?: typeof surfaceTokens.border;
    overlay?: typeof surfaceTokens.overlay;
    feedback?: typeof surfaceTokens.feedback;
    surface?: SurfaceTokens;
  }

  interface TypeBackground {
    input: string;
    inputHover: string;
    inputError: string;
    accentSubtle: string;
  }

  interface TypeText {
    hero: string;
    button: string;
    muted: string;
    accent: string;
    success: string;
    error: string;
  }

  // Typography engine schema modifications
  interface TypographyVariants {
    displayXL: CSSObject;
    display: CSSObject;
    bodyLarge: CSSObject;
    body: CSSObject;
    bodySmall: CSSObject;
  }

  interface TypographyVariantsOptions {
    displayXL?: CSSObject;
    display?: CSSObject;
    bodyLarge?: CSSObject;
    body?: CSSObject;
    bodySmall?: CSSObject;
  }

  interface Typography {
    displayXL: CSSObject;
    display: CSSObject;
    bodyLarge: CSSObject;
    body: CSSObject;
    bodySmall: CSSObject;
  }
}

declare module "@mui/material/Typography" {
  // Core JSX Component Variant Prop Syncing
  interface TypographyPropsVariantOverrides {
    displayXL: true;
    display: true;
    bodyLarge: true;
    body: true;
    bodySmall: true;
  }
}
