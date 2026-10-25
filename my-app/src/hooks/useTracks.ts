import { useFetch } from "./useFetch";
import type { Track } from "../types/track";


export function useTracks(term: string = "All", limit: number = 15){

    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=${limit}`;
    const {data, isLoading, error} = useFetch<{results: Track[]}>(url);

    const tracks = data?.results || [];

    return { tracks, isLoading, error};

}