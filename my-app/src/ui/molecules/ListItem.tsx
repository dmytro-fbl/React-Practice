import React from "react";
import { Music } from "lucide-react";
import { Badge } from "../atoms/Badge";

export interface ListItemProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  imageAlt?: string;
  badge?: string;
  meta?: string;
  actions?: React.ReactNode;
  className?: string;
}

export const ListItem: React.FC<ListItemProps> = ({
  title,
  subtitle,
  imageUrl,
  imageAlt = "",
  badge,
  meta,
  actions,
  className = "",
}) => {
  return (
    <div
      className={`py-3 px-3 flex items-center justify-between rounded-md hover:bg-surface-hover transition gap-4 group ${className}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={imageAlt || title}
            className="w-11 h-11 rounded-sm object-cover shadow-sm shrink-0"
          />
        ) : (
          <div className="w-11 h-11 rounded-sm bg-surface-muted flex items-center justify-center text-text-muted shrink-0">
            <Music className="w-5 h-5" />
          </div>
        )}

        <div className="min-w-0">
          <p className="text-sm font-semibold text-text-primary truncate group-hover:text-primary-text transition">
            {title}
          </p>
          {subtitle && (
            <p className="text-xs text-text-muted truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {badge && (
          <Badge variant="primary" size="sm" className="hidden sm:inline-flex">
            {badge}
          </Badge>
        )}
        {meta && (
          <span className="text-xs font-mono text-text-muted w-12 text-right">
            {meta}
          </span>
        )}
        {actions}
      </div>
    </div>
  );
};