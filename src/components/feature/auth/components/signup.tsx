"use client";
import * as React from "react";
import {Box} from "@mui/material";
import {
  MobileNav,
  MobileLogo,
  MobileHeroText,
  MobileHeroText2,
  MobileParagraph,
  Line,
  UserText,
  UserName,
} from "@/src/app/globalStyle";
import { useBreakpoints } from "@/src/hooks/breakpoints";
import { Typography } from "@mui/material";
import { Form, FormField } from "@/src/components/shared/ui/form";
import { Input } from "@/src/components/shared/ui/input/index";
const SignUp = () => {
  const { isMobile, isDesktop } = useBreakpoints();

  return (
    <div>
      <div className="sectionOne">
        {isMobile && (
          <>
            <MobileNav>
              <MobileLogo src="/logo.svg" alt="Logo" />
            </MobileNav>
            <MobileHeroText>JOIN THE</MobileHeroText>
            <MobileHeroText2>NEXUS</MobileHeroText2>
            <MobileParagraph>
              {" "}
              initiatize your Nexocode identity
            </MobileParagraph>
            <Line />

            <Box
              sx={{
                marginTop: "6px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <UserText>Operator ID</UserText>
              <UserName>NexoRider</UserName>
            </Box>
          </>
        )}

        {isDesktop && <Typography variant="h1">Desktop Feature</Typography>}
      </div>
      <div className="sectionTwo">
        <Form>
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom:"8px",
              }}
            >
              <UserName>NEW OPERATOR</UserName>
              <UserText>ALL REQUIRED</UserText>
            </Box>

            <Line />
          </Box>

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
