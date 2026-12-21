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
  fontFamily: theme.typography.fontFamily,
}));

export const StyledFieldWrapper = styled("div")({
  display: "flex",
  flexDirection: "column",
  width: "100%",
});

export const StyledLabel = styled("label")(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontSize: "0.75rem", // Matches compact uppercase terminal label
  fontWeight: 600,
  lineHeight: inputTokens.label.lineHeight,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: inputTokens.colors.placeholder, // Muted grey label text from design
  marginBottom: inputTokens.label.gap,
  display: "inline-flex",
  alignItems: "center",
  gap: "0.35rem",



  "& span[aria-hidden='true']": {
    color: inputTokens.states.focus.borderColor,
  },
}));

export const StyledHelperText = styled("span")(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontSize: inputTokens.helperText.fontSize,
  lineHeight: inputTokens.helperText.lineHeight,
  color: inputTokens.helperText.color,
  marginTop: inputTokens.helperText.marginTop,
}));

export const StyledErrorText = styled("span")(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontSize: inputTokens.errorText.fontSize,
  lineHeight: inputTokens.errorText.lineHeight,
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

  /* Typography */
  fontFamily: theme.typography.fontFamily,
  fontSize: inputTokens.typography.fontSize,
  fontWeight: inputTokens.typography.fontWeight,
  lineHeight: inputTokens.typography.lineHeight,

  /* Shape & Base Colors (Sharp 0px corners matching Neoncore UI) */
  borderRadius: 0,
  border: `${inputTokens.shape.borderWidth} solid ${
    hasError
      ? inputTokens.states.error.borderColor
      : inputTokens.states.default.borderColor
  }`,
  backgroundColor: inputTokens.colors.background,
  color: inputTokens.colors.foreground,
  caretColor: inputTokens.states.focus.borderColor,

  transition: inputTokens.transition,

  "&::placeholder": {
    color: inputTokens.colors.placeholder,
    opacity: 1,
  },

  /* Hover State */
  "&:hover:not(:disabled):not(:focus)": {
    borderColor: hasError
      ? inputTokens.states.error.borderColor
      : inputTokens.states.hover.borderColor,
  },

  /* Focus State (Crisp lime border, zero outline/shadow)  */
  "&:focus, &:focus-visible": {
    outline: "none",
    boxShadow: "none",
    borderColor: hasError
      ? inputTokens.states.error.borderColor
      : inputTokens.states.focus.borderColor,
  },

  /* Disabled State */
  "&:disabled": {
    backgroundColor: inputTokens.states.disabled.background,
    color: inputTokens.states.disabled.color,
    cursor: inputTokens.states.disabled.cursor,
    opacity: inputTokens.states.disabled.opacity,
  },
}));
