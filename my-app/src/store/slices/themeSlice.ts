import { createSlice } from "@reduxjs/toolkit";

export interface ThemeState {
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
            localStorage.setItem("app_theme", state.isDark ? "dark" : "light");

            const root = document.getElementById("root");
            if (root) {
                if (state.isDark) {
                    root.classList.add("dark");
                } else {
                    root.classList.remove("dark");
                }
            }
        },
    },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
