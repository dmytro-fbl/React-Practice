import React from "react";
import { Search, RotateCcw } from "lucide-react";
import { Card } from "../atoms/Card";
import { Input } from "../atoms/Input";
import { Select, type SelectOption } from "../atoms/Select";
import { Button } from "../atoms/Button";
import { FormField } from "../molecules/FormField";

export interface FilterSelectConfig {
  id: string;
  label: string;
  value: string | number;
  options: SelectOption[];
  onChange: (value: string) => void;
}

export interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchLabel?: string;
  searchPlaceholder?: string;
  filters?: FilterSelectConfig[];
  onReset?: () => void;
  resetLabel?: string;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchValue,
  onSearchChange,
  searchLabel = "Пошук",
  searchPlaceholder = "Введіть запит...",
  filters = [],
  onReset,
  resetLabel = "Скинути",
}) => {
  return (
    <Card padding="md" radius="lg">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        {/* Поле пошуку */}
        <FormField
          label={searchLabel}
          htmlFor="filter-search"
          className="md:col-span-5"
        >
          <Input
            id="filter-search"
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            leftIcon={<Search className="w-4 h-4" />}
          />
        </FormField>

        {/* Динамічні випадаючі списки фільтрів */}
        {filters.map((filter) => (
          <FormField
            key={filter.id}
            label={filter.label}
            htmlFor={filter.id}
            className="md:col-span-3"
          >
            <Select
              id={filter.id}
              value={filter.value}
              options={filter.options}
              onChange={(e) => filter.onChange(e.target.value)}
            />
          </FormField>
        ))}

        {/* Кнопка скидання */}
        {onReset && (
          <div className="md:col-span-1 flex justify-end">
            <Button
              variant="secondary"
              size="md"
              onClick={onReset}
              title={resetLabel}
              className="w-full"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="md:hidden">{resetLabel}</span>
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};