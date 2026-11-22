import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Track } from "../../types/track";

export interface FavoriteState {
    items: Track[];
}

const loadFavoriteFormStorage = (): Track[] => {
    try{
        const saved = localStorage.getItem("app_favorites");
        return saved ? JSON.parse(saved) : [];
    }catch{
        return [];
    }
};

const initialState: FavoriteState = {
    items: loadFavoriteFormStorage(),
};

export const favoritesSlice = createSlice({
    name: "favorites",
    initialState,
    reducers: {
        toggleFavorite: (state, action: PayloadAction<Track>) => {
            const track = action.payload;
            const existingIndex = state.items.findIndex((item) => item.trackId === track.trackId);

            if(existingIndex >= 0){
                state.items.splice(existingIndex, 1);
            }else{
                state.items.push(track);
            }

            localStorage.setItem("app_favorites", JSON.stringify(state.items));
        },
    },
});

export const {toggleFavorite} = favoritesSlice.actions;

export default favoritesSlice.reducer;