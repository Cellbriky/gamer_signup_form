import * as React from "react";
import {
  StyledForm,
  StyledFieldWrapper,
  StyledLabel,
  StyledErrorText,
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
  htmlFor?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  label,
  htmlFor,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <StyledFieldWrapper className={className}>
      {label && <StyledLabel htmlFor={htmlFor}>{label}</StyledLabel>}
      {children}
      {error && <StyledErrorText role="alert">{error}</StyledErrorText>}
    </StyledFieldWrapper>
  );
}
