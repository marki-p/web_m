import React from "react";
import { cn } from "../../utils/cn";

const Input = ({
  id,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  disabled = false,
  hasError = false,
  className = "",
}) => {
  return (
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      disabled={disabled}
      className={cn(
        "h-9 w-full rounded-md border bg-[#0F0F0F] px-3 text-sm text-[#FAFAFA] placeholder:text-[#6E6E6E] transition-colors duration-150 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
        hasError
          ? "border-[#F87171]/50 focus:border-[#F87171]"
          : "border-[#2E2E2E] focus:border-[#363636]",
        className
      )}
    />
  );
};

export default Input;
