"use client";

import * as React from "react";
import {
  StyledForm,
  StyledFieldWrapper,
  StyledLabel,
  StyledErrorText,
  StyledHelperText,
} from "./styles";

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
  className?: string;
}

export function Form({ children, className, ...props }: FormProps) {
  return (
    <StyledForm className={className} {...props}>
      {children}
    </StyledForm>
  );
}

export interface FormFieldProps {
  label?: string;
  htmlFor: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  label,
  htmlFor,
  error,
  helperText,
  required = false,
  children,
  className,
}: FormFieldProps) {
  const generatedId = React.useId();

  const errorId = `${generatedId}-error`;
  const helperId = `${generatedId}-helper`;

  const describedBy =
    [helperText ? helperId : undefined, error ? errorId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const field = React.isValidElement<
    React.HTMLAttributes<HTMLElement> & { required?: boolean }
  >(children)
    ? React.cloneElement(children, {
        id: htmlFor,
        required,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy,
      })
    : children;

  return (
    <StyledFieldWrapper className={className}>
      {label && (
        <StyledLabel htmlFor={htmlFor}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </StyledLabel>
      )}

      {field}

      {helperText && !error && (
        <StyledHelperText id={helperId}>{helperText}</StyledHelperText>
      )}

      {error && (
        <StyledErrorText id={errorId} role="alert">
          {error}
        </StyledErrorText>
      )}
    </StyledFieldWrapper>
  );
}
