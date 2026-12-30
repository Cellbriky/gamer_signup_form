"use client";
import * as React from "react";
import {HeroText} from "@/src/app/globalStyle";
import { useBreakpoints } from "@/src/hooks/breakpoints";
import { Typography } from "@mui/material";
import { Form, FormField } from "@/src/components/shared/ui/form";
import { Input } from "@/src/components/shared/ui/input/index";
const SignUp = () => {
  const { isMobile, isDesktop } = useBreakpoints();

  return (
    <div>
      <div className="sectionOne">
        <nav>
          {isMobile && (
            <>
              <HeroText >
                JOIN THE <br /> NEXUS
              </HeroText>
              <p>INITIALIZE YOUR NEONCORE IDENTITY</p>
            </>
          )}

          {isDesktop && <Typography variant="h1">Desktop Feature</Typography>}
        </nav>
      </div>
      <div className="sectionTwo">
        <Form>
          <FormField
            label="callsign"
            htmlFor="callsign"
            helperText="3-20 characters: letters, numbers, _ or -"
          >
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
    </div>
  );
};

export default SignUp;
