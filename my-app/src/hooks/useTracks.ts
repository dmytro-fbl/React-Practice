import { useFetch } from "./useFetch";
import type { Track } from "../types/track";
import type { DurationFilter } from "../components/SearchFilters";

export function useTracks(
    term: string = "rock",
    limit: number = 15,
    duration: DurationFilter = "all"
) {
    const safeTerm = term.trim() || "rock";
    const fetchLimit = duration === "all" ? limit : Math.min(Math.max(limit * 3, 30), 100);
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(safeTerm)}&entity=song&limit=${fetchLimit}`;
    
    const { data, isLoading, error } = useFetch<{ results: Track[] }>(url);

    const rawTracks = data?.results || [];

    const tracks = rawTracks
        .filter((track) => {
            if (duration === "all" || !track.trackTimeMillis) return true;
            const minutes = track.trackTimeMillis / 60000;
            if (duration === "short") return minutes < 3;
            if (duration === "medium") return minutes >= 3 && minutes <= 5;
            if (duration === "long") return minutes > 5;
            return true;
        })
        .slice(0, limit);

    return { tracks, isLoading, error };
}
