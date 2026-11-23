import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_FILTERS, type FilterFormValues } from "../../types/filter";
import type { RootState } from "../index";

export interface FilterState {
    values: FilterFormValues;
}

const initialState: FilterState = {
    values: DEFAULT_FILTERS,
};

export const filterSlice = createSlice({
    name: "filters",
    initialState,
    reducers: {
        setFilters: (state, action: PayloadAction<FilterFormValues>) => {
            state.values = action.payload;
        },
        resetFilters: (state) => {
            state.values = DEFAULT_FILTERS;
        },
    },
});

export const { setFilters, resetFilters } = filterSlice.actions;

export const selectFilters = (state: RootState) => state.filters.values;

export default filterSlice.reducer;
