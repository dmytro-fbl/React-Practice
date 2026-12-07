import React, { forwardRef } from "react";

export type InputSize = "sm" | "md";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: InputSize;
  hasError?: boolean;
  leftIcon?: React.ReactNode;
}

const sizeClasses: Record<InputSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-3.5 py-2 text-sm",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { size = "md", hasError = false, leftIcon, className = "", ...rest },
    ref
  ) => {
    const borderClass = hasError
      ? "border-danger focus:border-danger focus:ring-danger/20"
      : "border-border focus:border-primary focus:ring-primary/20";

    return (
      <div className="relative w-full">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          className={`w-full bg-surface text-text-primary placeholder:text-text-muted border rounded-md shadow-sm outline-none transition focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed ${borderClass} ${
            sizeClasses[size]
          } ${leftIcon ? "pl-9" : ""} ${className}`}
          {...rest}
        />
      </div>
    );
  }
);

Input.displayName = "Input";