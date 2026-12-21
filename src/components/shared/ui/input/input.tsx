"use client";

import * as React from "react";
import { StyledInput, type InputSize } from "./style";

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  /** Controls the height of the input based on inputTokens */
  size?: InputSize;
  /** Explicitly force error styling (automatically detected when wrapped in FormField) */
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ size = "xs", hasError, "aria-invalid": ariaInvalid, ...props }, ref) => {
    const isInvalid = Boolean(
      hasError || ariaInvalid === true || ariaInvalid === "true",
    );

    return (
      <StyledInput
        ref={ref}
        sizeVariant={size}
        hasError={isInvalid}
        aria-invalid={isInvalid}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export default Input;
