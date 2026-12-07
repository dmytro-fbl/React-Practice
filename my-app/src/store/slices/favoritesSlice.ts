import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Track } from "../../types/track";
import type { RootState } from "../index";

export interface FavoriteState {
    items: Track[];
}

const initialState: FavoriteState = {
    items: [],
};

export const favoritesSlice = createSlice({
    name: "favorites",
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<Track>) => {
            const track = action.payload;
            const existingIndex = state.items.findIndex((item) => item.trackId === track.trackId);

            if (existingIndex >= 0) {
                state.items.splice(existingIndex, 1);
            } else {
                state.items.push(track);
            }
        },
    },
});

export const { toggleFavorite } = favoritesSlice.actions;

export const selectFavorites = (state: RootState) => state.favorites.items;
export const selectFavoritesCount = (state: RootState) => state.favorites.items.length;

export default favoritesSlice.reducer;
