"use client";

import { styled } from "@mui/material/styles";

export const StyledForm = styled("form")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  background: theme.palette.background.paper,
  padding: theme.spacing(1), // 16px (equivalent to Tailwind p-4)
  borderRadius: theme.spacing(0), // 8px (equivalent to Tailwind rounded-lg)
  boxShadow: theme.shadows[1],
  gap: theme.spacing(0), // 16px (equivalent to Tailwind gap-4)
  border: `1px solid ${theme.palette.divider}`,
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
      color:theme.palette.text.accent,
    },
}));

export const StyledErrorText = styled("p")(({ theme }) => ({
  ...theme.typography.caption,
  color: theme.palette.error.main,
  margin: 0,
}));
