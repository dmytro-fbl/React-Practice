import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import themeReducer from "./slices/themeSlice";
import filterReducer from "./slices/filterSlice";
import favoritesReducer from "./slices/favoritesSlice";

export const store = configureStore({
    reducer:{
        theme: themeReducer,
        filters: filterReducer,
        favorites: favoritesReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;