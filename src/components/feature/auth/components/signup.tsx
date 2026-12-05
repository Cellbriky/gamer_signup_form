"use client";

import { Form, FormField } from '@/src/components/shared/ui/form/index';
import { Typography } from '@mui/material';
import React from 'react'
const SignUp = () => {
  return (
    <div>
      <Typography variant="h1">Sign Up</Typography>
      <Form>
        <FormField label="Username" htmlFor="username" children={undefined} />
        <FormField label="Email" htmlFor="email" children={undefined} />
        <FormField label="Password" htmlFor="password" children={undefined} />
      </Form>
    </div>
  )
}

export default SignUp
