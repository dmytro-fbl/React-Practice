import React from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";

export type AlertVariant = "danger" | "info" | "success";

export interface AlertProps {
  title: string;
  message?: string;
  variant?: AlertVariant;
  className?: string;
}

const variantClasses: Record<AlertVariant, string> = {
  danger: "bg-danger-soft border-danger/30 text-danger-text",
  info: "bg-primary-soft border-primary/30 text-primary-text",
  success: "bg-success-soft border-success/30 text-success-text",
};

const variantIcons: Record<AlertVariant, React.ReactNode> = {
  danger: <AlertCircle className="w-5 h-5 shrink-0" />,
  info: <Info className="w-5 h-5 shrink-0" />,
  success: <CheckCircle2 className="w-5 h-5 shrink-0" />,
};

export const Alert: React.FC<AlertProps> = ({
  title,
  message,
  variant = "info",
  className = "",
}) => {
  return (
    <div
      role="alert"
      className={`p-4 border rounded-lg flex items-start gap-3 ${variantClasses[variant]} ${className}`}
    >
      <div className="mt-0.5">{variantIcons[variant]}</div>
      <div>
        <h4 className="font-bold text-sm">{title}</h4>
        {message && <p className="text-xs opacity-90 mt-0.5">{message}</p>}
      </div>
    </div>
  );
};