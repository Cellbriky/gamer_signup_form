import "@mui/material/styles";
import "@mui/material/Typography";
import type { CSSObject } from "@mui/material/styles";
import { surfaceTokens, type SurfaceTokens } from "./tokens/semantic/surface";
import { layoutTokens } from "./tokens/semantic/layout";

declare module "@mui/material/styles" {
  // Config layout interface extensions
  interface Theme {
    layout: typeof layoutTokens;
  }

  interface ThemeOptions {
    layout?: typeof layoutTokens;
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
