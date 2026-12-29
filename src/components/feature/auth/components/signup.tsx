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
        {isMobile && (
          <Typography variant="h1">Open Mobile Menu CALLSING</Typography>
        )}

        {isDesktop && <Typography variant="h1">Desktop Feature</Typography>}
      </nav>
      <Form>
        <FormField label="callsign" htmlFor="callsign">
          <Input name="text" placeholder="e.g Vortex_07 " />
        </FormField>
        <FormField label="Email" htmlFor="email">
          <Input name="email" placeholder="you@gmail.com" />
        </FormField>
        <FormField label="Password" htmlFor="password">
          <Input
            name="password"
            type="password"
            placeholder="Enter your password"
          />
        </FormField>
        <FormField label="Confirm Password" htmlFor="confirmPassword">
          <Input
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
          />
        </FormField>
      </Form>
    </div>
  );
}

export default SignUp
