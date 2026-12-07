import React from "react";
import { Card } from "../atoms/Card";
import { Badge, type BadgeVariant } from "../atoms/Badge";

export interface StatCardProps {
  title: string;
  value: string | number;
  badgeText?: string;
  badgeVariant?: BadgeVariant;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  badgeText,
  badgeVariant = "primary",
  icon,
}) => {
  return (
    <Card padding="md" radius="lg" hoverable>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          {title}
        </span>
        {icon && <span className="text-primary-text">{icon}</span>}
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="text-2xl font-extrabold text-text-primary truncate">
          {value}
        </p>
        {badgeText && (
          <Badge variant={badgeVariant} size="sm" className="shrink-0">
            {badgeText}
          </Badge>
        )}
      </div>
    </Card>
  );
};