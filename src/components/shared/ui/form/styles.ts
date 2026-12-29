"use client";

import { styled } from "@mui/material/styles";
import { inputTokens } from "@/src/theme/component/input";
export const StyledForm = styled("form")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  background: theme.palette.background.paper,
  padding: theme.spacing(1), // 16px (equivalent to Tailwind p-4)
  borderRadius: theme.spacing(0), // 8px (equivalent to Tailwind rounded-lg)
  boxShadow: theme.shadows[1],
  gap: theme.spacing(0), // 16px (equivalent to Tailwind gap-4)
  border: `1px solid ${theme.palette.divider}`,
  maxWidth: "100%",
  boxSizing: "border-box",
  margin: theme.layout.pagePadding.xs, // 16px (equivalent to Tailwind m-4)
}));

export const StyledFieldWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  padding: theme.spacing(1), // 8px (equivalent to Tailwind p-2)
  borderRadius: theme.spacing(0), // 8px (equivalent to Tailwind rounded-lg)                                                                                                  
  flexDirection: "column",
  gap: theme.spacing(0.5), // 6px (equivalent to Tailwind gap-1.5)
}));

export const StyledLabel = styled("label")(({ theme }) => ({
  ...theme.typography.caption, // 12px (equivalent to Tailwind text-xs)
  color: theme.palette.text.secondary,
  fontWeight: 400,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
    /* Terminal '>' prefix shown in design */
    "&::before": {
      content: '">"',
      fontWeight: 400,
      marginRight: theme.spacing(0.5), // 4px (equivalent to Tailwind mr-1)
      color:theme.palette.text.accent,
    },
}));
/*
export const StyledHelperText = styled("span")(({ theme }) => ({
  fontFamily: theme.typography.fontFamily,
  fontSize: inputTokens.helperText.fontSize,
  lineHeight: inputTokens.helperText.lineHeight,
  color: inputTokens.helperText.color,
  marginTop: inputTokens.helperText.marginTop,
})); */
export const StyledHelperText = styled("span")(({ theme }) => ({
  display: "block",
  fontFamily: theme.typography.fontFamily,
  fontSize: inputTokens.helperText.fontSize,
  lineHeight: inputTokens.helperText.lineHeight,
  color: inputTokens.helperText.color,
  marginTop: inputTokens.helperText.marginTop,
  fontWeight: 400,
}));
export const StyledErrorText = styled("p")(({ theme }) => ({
  ...theme.typography.caption,
  color: theme.palette.error.main,
  margin: 0,
}));
