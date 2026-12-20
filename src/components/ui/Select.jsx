import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../../utils/cn";

const Select = ({
  id,
  name,
  value,
  options = [],
  onChange,
  onBlur,
  disabled = false,
  className = "",
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const selectedOption =
    options.find((opt) => String(opt.value) === String(value)) || options[0];

  useEffect(() => {
    if (!open) return;

    const handleMouseDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
        if (onBlur) {
          onBlur({ target: { name, value } });
        }
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, name, value, onBlur]);

  const handleSelect = (optValue) => {
    if (onChange) {
      onChange({ target: { value: optValue, name } });
    }
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={cn("relative w-full", className)}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={cn(
          "flex h-9 w-full items-center justify-between gap-2 rounded-md border bg-[#0F0F0F] px-3 text-left text-sm text-[#FAFAFA] transition-colors duration-150 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
          open
            ? "border-[#3ECF8E]/50"
            : "border-[#2E2E2E] hover:border-[#363636]"
        )}
      >
        <span className="truncate">{selectedOption?.label ?? ""}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-[#6E6E6E] transition-transform duration-150",
            open && "rotate-180 text-[#FAFAFA]"
          )}
          strokeWidth={1.75}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-60 overflow-y-auto rounded-lg border border-[#2E2E2E] bg-[#171717] p-1 shadow-[0_16px_40px_rgba(0,0,0,0.75)]"
          >
            {options.map((option) => {
              const isSelected = String(option.value) === String(value);
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors duration-100 cursor-pointer",
                    isSelected
                      ? "bg-[#242424] font-medium text-[#FAFAFA]"
                      : "text-[#A0A0A0] hover:bg-[#242424] hover:text-[#FAFAFA]"
                  )}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && (
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-[#3ECF8E]"
                      strokeWidth={2}
                    />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Select;
