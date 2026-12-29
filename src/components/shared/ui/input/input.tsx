"use client";

import * as React from "react";
import Image from "next/image";

import {
  StyledInput,
  InputWrapper,
  InputIconButton,
  type InputSize,
} from "./style";

import EyeIcon from "@/src/assets/image/icon-eye.svg";
import EyeOffIcon from "@/src/assets/image/icon-eye-off.svg";

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  size?: InputSize;
  hasError?: boolean;
  icon?: React.ReactNode;
  onIconClick?: () => void;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = "md",
      hasError,
      type = "text",
      icon,
      onIconClick,
      "aria-invalid": ariaInvalid,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);

    const isInvalid = Boolean(
      hasError || ariaInvalid === true || ariaInvalid === "true",
    );

    const isPassword = type === "password";

    const handleIconClick = () => {
      if (isPassword) {
        setShowPassword((prev) => !prev);
      } else if (onIconClick) {
        onIconClick();
      }
    };

    return (
      <InputWrapper>
        <StyledInput
          ref={ref}
          sizeVariant={size}
          hasError={isInvalid}
          aria-invalid={isInvalid}
          type={isPassword && showPassword ? "text" : type}
          {...props}
        />

        {(isPassword || icon) && (
          <InputIconButton
            type="button"
            onClick={handleIconClick}
            aria-label={
              isPassword
                ? showPassword
                  ? "Hide password"
                  : "Show password"
                : "Input action"
            }
          >
            {isPassword ? (
              <Image
                src={showPassword ? EyeOffIcon : EyeIcon}
                alt=""
                width={20}
                height={20}
              />
            ) : (
              icon
            )}
          </InputIconButton>
        )}
      </InputWrapper>
    );
  },
);

Input.displayName = "Input";

export default Input;
