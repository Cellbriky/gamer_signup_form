import { useMediaQuery } from "@reactuses/core";
export const useBreakpoints = () => {
  const isMobile = useMediaQuery("(max-width: 767px)", false);
  const isTablet = useMediaQuery(
    "(min-width: 768px) and (max-width: 1023px)",
    false,
  );
  const isDesktop = useMediaQuery("(min-width: 1024px)", false);
  /* Professionally use   const 
  isSm = useMediaQuery("(min-width: 640px)", false);
  const isMd = useMediaQuery("(min-width: 768px)", false);
  const isLg = useMediaQuery("(min-width: 1024px)", false);
  const isXl = useMediaQuery("(min-width: 1280px)", false);
  const is2Xl = useMediaQuery("(min-width: 1536px)", false);*/
  return { isMobile, isTablet, isDesktop };
}