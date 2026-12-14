"use client";

import { useBreakpoints } from "@/src/hooks/breakpoints";
import { Typography } from "@mui/material";

const  SignUp=()=> {
  const { isMobile, isDesktop } = useBreakpoints();

  return (
    <nav>
      {isMobile  &&
        <button>Open Mobile Menu</button>
      }

      {isDesktop && <span>Desktop Feature</span>}
    </nav>
  );
}

export default SignUp
