import { useAppSelector, useAppDispatch } from "../store";
import { setFilters, resetFilters, selectFilters } from "../store/slices/filterSlice";
import type { DurationFilter } from "../types/filter";
import { FilterBar } from "../ui";

export * from "../types/filter";

const LIMIT_OPTIONS = [
  { value: 5, label: "5 треків" },
  { value: 15, label: "15 треків" },
  { value: 30, label: "30 треків" },
  { value: 50, label: "50 треків" },
];

const DURATION_OPTIONS = [
  { value: "all", label: "Будь-яка тривалість" },
  { value: "short", label: "Короткі (< 3 хв)" },
  { value: "medium", label: "Середні (3–5 хв)" },
  { value: "long", label: "Довгі (> 5 хв)" },
];

export function SearchFilters() {
  const filters = useAppSelector(selectFilters);
  const dispatch = useAppDispatch();

  return (
    <FilterBar
      searchValue={filters.term}
      onSearchChange={(term) => dispatch(setFilters({ ...filters, term }))}
      searchLabel="Пошук треків"
      searchPlaceholder="Введіть виконавця, пісню або жанр..."
      filters={[
        {
          id: "limit-select",
          label: "Кількість",
          value: filters.limit,
          options: LIMIT_OPTIONS,
          onChange: (val) =>
            dispatch(setFilters({ ...filters, limit: Number(val) })),
        },
        {
          id: "duration-select",
          label: "Тривалість",
          value: filters.duration,
          options: DURATION_OPTIONS,
          onChange: (val) =>
            dispatch(
              setFilters({ ...filters, duration: val as DurationFilter })
            ),
        },
      ]}
      onReset={() => dispatch(resetFilters())}
      resetLabel="Скинути фільтри"
    />
  );
}
