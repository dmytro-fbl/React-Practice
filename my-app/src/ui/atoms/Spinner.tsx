import React from "react";

export type SpinnerSize = "sm" | "md" | "lg";

export interface SpinnerProps {
  size?: SpinnerSize;
  label?: string;
  className?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
  sm: "w-4 h-4 border-2",
  md: "w-8 h-8 border-[3px]",
  lg: "w-12 h-12 border-4",
};

export const Spinner: React.FC<SpinnerProps> = ({
  size = "md",
  label,
  className = "",
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <div
        className={`rounded-full border-border border-t-primary animate-spin ${sizeClasses[size]}`}
      />
      {label && (
        <span className="text-sm font-medium text-text-muted">{label}</span>
      )}
    </div>
  );
};