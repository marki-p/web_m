import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

const VARIANT_CLASSES = {
  primary:
    "bg-[#3ECF8E] text-[#0A0A0A] font-medium hover:bg-[#35BA7F] border border-transparent",
  secondary:
    "bg-[#1C1C1C] text-[#FAFAFA] border border-[#2E2E2E] hover:border-[#3F3F3F] hover:bg-[#242424]",
  ghost:
    "bg-transparent text-[#A0A0A0] border border-transparent hover:bg-[#1C1C1C] hover:text-[#FAFAFA]",
  danger:
    "bg-[#F87171]/10 text-[#FCA5A5] border border-[#F87171]/25 hover:bg-[#F87171]/20 hover:border-[#F87171]/40",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-xs rounded-md gap-1.5",
  md: "h-9 px-4 text-sm rounded-md gap-2",
  lg: "h-11 px-5 text-sm rounded-lg gap-2",
};

const PrimaryButton = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "md",
  className = "",
  ariaLabel,
  title,
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      title={title}
      whileHover={disabled ? undefined : { y: -1, scale: 1.015 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(
        "inline-flex items-center justify-center font-medium transition-colors duration-150 cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed",
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className
      )}
    >
      {children}
    </motion.button>
  );
};

export default PrimaryButton;
