import "@mui/material/styles";
import "@mui/material/Typography";
import type { CSSObject } from "@mui/material/styles";
import { surfaceTokens } from "./tokens/semantic/surface";

declare module "@mui/material/styles" {
  // Config layout interface extensions
  interface Palette {
    border: typeof surfaceTokens.border;
    overlay: typeof surfaceTokens.overlay;
  }
  interface PaletteOptions {
    border?: typeof surfaceTokens.border;
    overlay?: typeof surfaceTokens.overlay;
  }
  interface TypeText {
    hero: string;
    button: string;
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
