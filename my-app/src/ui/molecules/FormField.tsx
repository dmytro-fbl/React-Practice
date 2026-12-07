import React from "react";

export interface FormFieldProps {
    label: string;
    htmlFor?: string;
    error?: string;
    hint?: string;
    className?: string;
    children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  htmlFor,
  error,
  hint,
  className = "",
  children,
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={htmlFor}
        className="text-xs font-semibold text-text-secondary"
      >
        {label}
      </label>
      {children}
      {error ? (
        <span className="text-xs font-medium text-danger-text">{error}</span>
      ) : (
        hint && <span className="text-xs text-text-muted">{hint}</span>
      )}
    </div>
  );
};
