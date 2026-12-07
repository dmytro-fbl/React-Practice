import React from "react";

export type CardPadding = "none" | "sm" | "md" | "lg";
export type CardRadius = "md" | "lg" | "xl";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: CardPadding;
  radius?: CardRadius;
  hoverable?: boolean;
  children: React.ReactNode;
}

const paddingClasses: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-4",
  md: "p-card",
  lg: "p-8",
};

const radiusClasses: Record<CardRadius, string> = {
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
};

export const Card: React.FC<CardProps> = ({
  padding = "md",
  radius = "lg",
  hoverable = false,
  className = "",
  children,
  ...rest
}) => {
  return (
    <div
      className={`bg-surface border border-border shadow-sm transition ${paddingClasses[padding]} ${radiusClasses[radius]} ${
        hoverable ? "hover:shadow-md hover:border-primary/40" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};