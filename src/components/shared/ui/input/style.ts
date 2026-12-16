import { styled } from "@mui/material/styles";
import { inputTokens } from "@/src/theme/component/input";

export type InputSize = keyof typeof inputTokens.dimensions.height;

interface StyledInputProps {
  sizeVariant: InputSize;
  hasError?: boolean;
}

export const StyledForm = styled("form")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2.5),
  width: "100%",
  boxSizing: "border-box",

  /* Semantic Surface & Typography */
  backgroundColor: theme.palette.background.paper,
  border: `${inputTokens.shape.borderWidth} solid ${theme.palette.divider}`,
  padding: theme.spacing(3),
  fontFamily: theme.typography.fontFamily,
  color: theme.palette.text.primary,
}));

export const StyledFieldWrapper = styled("div")({
  display: "flex",
  flexDirection: "column",
  width: "100%",
});

export const StyledLabel = styled("label")(({ theme }) => ({
  ...theme.typography.overline,
  fontFamily: theme.typography.fontFamily,
  color: theme.palette.text.primary,
  marginBottom: inputTokens.label.gap,
  display: "inline-flex",
  alignItems: "center",
  gap: "0.35rem",

  /* Terminal '>' prefix */
  "&::before": {
    content: '">"',
    color: theme.palette.text.secondary,
    fontWeight: 700,
  },

  /* Required asterisk */
  "& span[aria-hidden='true']": {
    color: theme.palette.primary.main,
  },
}));

export const StyledHelperText = styled("span")(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: theme.typography.fontFamily,
  color: theme.palette.text.secondary,
  marginTop: inputTokens.helperText.marginTop,
}));

export const StyledErrorText = styled("span")(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: theme.typography.fontFamily,
  color: theme.palette.error.main,
  marginTop: inputTokens.errorText.marginTop,
}));

export const StyledInput = styled("input", {
  shouldForwardProp: (prop) => prop !== "sizeVariant" && prop !== "hasError",
})<StyledInputProps>(({ theme, sizeVariant, hasError }) => ({
  width: "100%",
  boxSizing: "border-box",

  /* Dimensions */
  height: inputTokens.dimensions.height[sizeVariant],
  padding: `${inputTokens.dimensions.padding.vertical} ${inputTokens.dimensions.padding.horizontal}`,

  /* Semantic Typography */
  ...theme.typography.body,
  fontFamily: theme.typography.fontFamily,

  /* Shape & Semantic Surface Colors */
  borderRadius: 0,
  border: `${inputTokens.shape.borderWidth} solid ${
    hasError ? theme.palette.error.main : theme.palette.divider
  }`,
  backgroundColor: theme.palette.background.default,
  color: theme.palette.text.hero,
  caretColor: theme.palette.primary.main,

  transition: inputTokens.transition,

  "&::placeholder": {
    color: theme.palette.text.secondary,
    opacity: 1,
  },

  /* Hover State (Single consolidated rule) */
  "&:hover:not(:disabled):not(:focus)": {
    borderColor: hasError
      ? theme.palette.error.main
      : theme.palette.border.subtle,
  },

  /* Focus State (Crisp lime border, zero outline/shadow) */
  "&:focus, &:focus-visible": {
    outline: "none",
    boxShadow: "none",
    borderColor: hasError
      ? theme.palette.error.main
      : theme.palette.primary.main,
  },

  /* Disabled State */
  "&:disabled": {
    backgroundColor: inputTokens.states.disabled.background,
    color: theme.palette.text.secondary,
    cursor: inputTokens.states.disabled.cursor,
    opacity: inputTokens.states.disabled.opacity,
  },
}));
