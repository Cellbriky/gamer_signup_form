import { styled } from "@mui/material/styles";
export const HeroText = styled("div")(({ theme }) => ({
  display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: theme.spacing(2),
    borderBottom: `1px solid ${theme.palette.divider}`,
    ...theme.typography.displayXL,
}));