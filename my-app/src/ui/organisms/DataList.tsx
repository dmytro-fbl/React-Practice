import React from "react";
import { Card } from "../atoms/Card";
import { Badge } from "../atoms/Badge";
import { Spinner } from "../atoms/Spinner";
import { Alert } from "../molecules/Alert";
import { ListItem, type ListItemProps } from "../molecules/ListItem";

export interface DataListItem extends ListItemProps {
  id: string | number;
}

export interface DataListProps {
  title?: string;
  items: DataListItem[];
  isLoading?: boolean;
  error?: string | null;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  renderItemWrapper?: (
    item: DataListItem,
    content: React.ReactNode
  ) => React.ReactNode;
}

export const DataList: React.FC<DataListProps> = ({
  title,
  items,
  isLoading = false,
  error = null,
  emptyTitle = "Нічого не знайдено",
  emptyDescription = "Спробуйте змінити параметри пошуку або фільтри.",
  emptyAction,
  renderItemWrapper,
}) => {
  if (isLoading) {
    return (
      <Card padding="lg" radius="lg" className="flex justify-center">
        <Spinner size="lg" label="Завантаження даних..." />
      </Card>
    );
  }

  if (error) {
    return (
      <Alert
        variant="danger"
        title="Не вдалося завантажити дані"
        message={error}
      />
    );
  }

  if (items.length === 0) {
    return (
      <Card padding="lg" radius="lg" className="text-center">
        <h3 className="text-lg font-bold text-text-primary">{emptyTitle}</h3>
        <p className="text-sm text-text-muted mt-1 max-w-sm mx-auto">
          {emptyDescription}
        </p>
        {emptyAction && <div className="mt-5">{emptyAction}</div>}
      </Card>
    );
  }

  return (
    <Card padding="md" radius="lg">
      {title && (
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-text-primary">{title}</h2>
          <Badge variant="neutral" size="sm">
            {items.length}
          </Badge>
        </div>
      )}

      <ul className="divide-y divide-border">
        {items.map((item) => {
          const { id, ...listItemProps } = item;
          const content = <ListItem {...listItemProps} />;

          return (
            <li key={id}>
              {renderItemWrapper ? renderItemWrapper(item, content) : content}
            </li>
          );
        })}
      </ul>
    </Card>
  );
};