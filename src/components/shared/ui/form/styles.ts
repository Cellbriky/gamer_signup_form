"use client";

import { styled } from "@mui/material/styles";

export const StyledForm = styled("form")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2), // 16px (equivalent to Tailwind gap-4)
}));

export const StyledFieldWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.75), // 6px (equivalent to Tailwind gap-1.5)
}));

export const StyledLabel = styled("label")(({ theme }) => ({
  ...theme.typography.body2,
  fontWeight: 500,
  color: theme.palette.text.primary,
}));

export const StyledErrorText = styled("p")(({ theme }) => ({
  ...theme.typography.caption,
  color: theme.palette.error.main,
  margin: 0,
}));
