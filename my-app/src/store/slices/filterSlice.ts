import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { DEFAULT_FILTERS, type FilterFormValues } from "../../types/filter";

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

export const { setFilters, resetFilters} = filterSlice.actions;

export default filterSlice.reducer;