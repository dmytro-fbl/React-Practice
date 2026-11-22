import { createSlice } from "@reduxjs/toolkit";

export interface ThemeState{
    isDark: boolean;
}

const initialState: ThemeState = {
    isDark: localStorage.getItem("app_theme") === "dark",
};

export const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.isDark = !state.isDark;

            localStorage.setItem("app_theme", state.isDark ? "dark": "light");
            if(state.isDark){
                document.documentElement.classList.add("dark");
            }else{
                document.documentElement.classList.remove("dark");
            }
        },
    },
});

export const { toggleTheme } = themeSlice.actions;

export default themeSlice.reducer;