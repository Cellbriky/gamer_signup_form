import { styled } from "@mui/material/styles";
import { InputTokens } from "@/src/theme/component/input";
export const MobileNav = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: theme.spacing(2), // 16px (equivalent to Tailwind mb-4)
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[1],
}));
export const MobileLogo = styled("img")(({ theme }) => ({
  height: theme.spacing(3), // 16px (equivalent to Tailwind h-8)
  width: "auto",
}));
export const MobileHeroText = styled("div")(({ theme }) => ({
  display: "flex",
  ...theme.typography.h1,
  "::before": {
    content: '"//"',
    ...theme.typography.h1,
    marginRight: theme.spacing(0.6), // 4px (equivalent to Tailwind mr-1)
    color: theme.palette.text.accent,
  },
}));
export const MobileHeroText2 = styled("div")(({ theme }) => ({
  display: "flex",
  ...theme.typography.h1,
  marginTop: theme.spacing(-0.6), // 4px (equivalent to Tailwind mt-1)
}));
export const MobileParagraph = styled("p")(({ theme }) => ({
  ...theme.typography.caption,
  color: theme.palette.text.secondary,
  textTransform: "uppercase",
  fontWeight: 400,
  marginTop: theme.spacing(0.5), // 4px (equivalent to Tailwind mt-1)
  marginBottom: theme.spacing(2)
}));
export const Line = styled("hr")(({ theme }) => ({
  border: "none",
  borderTop: `1px solid ${theme.palette.divider}`,
}));
export const UserText = styled("span")(({ theme }) => ({
  display: "block",
  ...theme.typography.caption,
  color: theme.palette.text.muted,
  textTransform:"uppercase"

}));
export const UserName= styled("span")(({ theme }) => ({
  display: "block",
  ...theme.typography.caption,
  color: theme.palette.text.secondary,
  marginTop: theme.spacing(0),
}));