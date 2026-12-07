import React, { forwardRef } from "react";

export type SelectSize = "sm" | "md";

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  size?: SelectSize;
  hasError?: boolean;
  options?: SelectOption[];
}

const sizeClasses: Record<SelectSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-3.5 py-2 text-sm",
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      size = "md",
      hasError = false,
      options,
      className = "",
      children,
      ...rest
    },
    ref
  ) => {
    const borderClass = hasError
      ? "border-danger focus:border-danger focus:ring-danger/20"
      : "border-border focus:border-primary focus:ring-primary/20";

    return (
      <select
        ref={ref}
        className={`w-full bg-surface text-text-primary border rounded-md shadow-sm outline-none transition cursor-pointer focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed ${borderClass} ${sizeClasses[size]} ${className}`}
        {...rest}
      >
        {options
          ? options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))
          : children}
      </select>
    );
  }
);

Select.displayName = "Select";