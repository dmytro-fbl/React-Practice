export type DurationFilter = "all" | "short" | "medium" | "long";

export interface FilterFormValues {
    term: string;
    limit: number;
    duration: DurationFilter;
}

export const DEFAULT_FILTERS: FilterFormValues = {
    term: "rock",
    limit: 15,
    duration: "all",
};

export interface FilterContextType {
    filters: FilterFormValues;
    setFilters: (filters: FilterFormValues) => void;
    resetFilters: () => void;
}