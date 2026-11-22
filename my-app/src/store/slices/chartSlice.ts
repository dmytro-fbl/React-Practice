import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { payloadSearcher } from "recharts/types/chart/SunburstChart";

export type ChartType = "bar" | "line" | "pie";

export interface ChartState {
    type: ChartType;
}

const initialState: ChartState = {
    type: "bar",
};

export const chartSlice = createSlice({
    name: "chart",
    initialState,
    reducers: {
        setChartType: (state, action: PayloadAction<ChartType>) => {
            state.type = action.payload;
        },
    },
});

export const {setChartType} = chartSlice.actions;
export default chartSlice.reducer;