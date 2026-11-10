import React, { createContext, useState } from "react";
import {
    DEFAULT_FILTERS,
    type FilterFormValues,
    type FilterContextType,
} from "../types/filter";

export const FilterContext = createContext<FilterContextType | undefined>(undefined);

interface FilterProviderProps {
    children: React.ReactNode;
}

export function FilterProvider({ children }: FilterProviderProps) {
    const [filters, setFilters] = useState<FilterFormValues>(DEFAULT_FILTERS);

    const resetFilters = () => {
        setFilters(DEFAULT_FILTERS);
    };

    return (
        <FilterContext.Provider value={{ filters, setFilters, resetFilters }}>
            {children}
        </FilterContext.Provider>
    );
}