"use client";

import { useBreakpoints } from "@/src/hooks/breakpoints";
import { Typography } from "@mui/material";
import { Form, FormField } from "@/src/components/shared/ui/form";
import { Input } from "@/src/components/shared/ui/input/index";
const  SignUp=()=> {
  const { isMobile, isDesktop } = useBreakpoints();

  return (
    <div>
      <nav>
        {isMobile && <button>Open Mobile Menu</button>}

        {isDesktop && <span>Desktop Feature</span>}
      </nav>
      <Form>
        <FormField label="Username" htmlFor="username">
          <Input name="username" placeholder="Enter your username" />
        </FormField>
        <FormField label="> CALLSIGN" htmlFor="email">  
          <Input name="email" placeholder="you@gmail.com" />
        </FormField>
      </Form>
    </div>
  );
}

export default SignUp
