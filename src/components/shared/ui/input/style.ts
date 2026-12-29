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
  paddingRight: "3rem",

  /* Typography */
  fontFamily: theme.typography.fontFamily,
  fontSize: inputTokens.typography.fontSize,
  fontWeight: inputTokens.typography.fontWeight,
  lineHeight: inputTokens.typography.lineHeight,

  /* Shape & Base Colors */
  borderRadius: 0,
  border: `${inputTokens.shape.borderWidth} solid ${
    hasError
      ? inputTokens.states.error.borderColor
      : inputTokens.states.default.borderColor
  }`,
  outline: "none",
  backgroundColor: inputTokens.colors.background,
  color: inputTokens.colors.foreground,
  caretColor: inputTokens.states.focus.borderColor,

  transition: inputTokens.transition,

  "&::placeholder": {
    color: inputTokens.colors.placeholder,
    opacity: 1,
  },

  /* Hide browser's native password reveal controls */
  "&::-ms-reveal": {
    display: "none",
  },

  "&::-ms-clear": {
    display: "none",
  },

  "&::-webkit-credentials-auto-fill-button": {
    visibility: "hidden",
    display: "none !important",
    pointerEvents: "none",
  },

  /* Hover State */
  "&:hover:not(:disabled):not(:focus)": {
    borderColor: hasError
      ? inputTokens.states.error.borderColor
      : inputTokens.states.hover.borderColor,
  },

  /* Focus State */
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

/* Input Wrapper */
export const InputWrapper = styled("div")({
  position: "relative",
  display: "flex",
  alignItems: "center",
  width: "100%",
});

/* Input Icon Button */
export const InputIconButton = styled("button")({
  position: "absolute",
  right: "1rem",
  top: "50%",
  transform: "translateY(-50%)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  padding: 0,
  border: "none",
  outline: "none",
  backgroundColor: "transparent",

  cursor: "pointer",
  color: "inherit",

  "& img, & svg": {
    display: "block",
    width: "1.25rem",
    height: "1.25rem",
  },

  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: inputTokens.states.focus.borderColor,
    outlineOffset: "3px",
  },

  "&:disabled": {
    cursor: "not-allowed",
    opacity: 0.5,
  },
});
