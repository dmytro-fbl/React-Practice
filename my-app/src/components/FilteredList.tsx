import { useState } from "react";
import { TrackList } from "./TrackList";
import { GenreSelect } from "./GenreSelect";
import type { Track } from "../types/track";

interface FilteredListProps {
    tracks: Track[];
}

export function FilteredList({ tracks }: FilteredListProps) {
    const [selectedGenre, setSelectedGenre] = useState<string>("All");
    const [sortBy, setSortBy] = useState<"relevance" | "name" | "duration">("relevance");

    const genres = Array.from(new Set(tracks.map((track) => track.primaryGenreName)));

    const filteredTracks = selectedGenre === "All"
        ? tracks
        : tracks.filter((track) => track.primaryGenreName === selectedGenre);

    const sortedTracks = [...filteredTracks].sort((a, b) => {
        if (sortBy === "name") {
            return a.trackName.localeCompare(b.trackName);
        }
        if (sortBy === "duration") {
            return a.trackTimeMillis - b.trackTimeMillis;
        }
        return 0; 
    });

    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm transition">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-400">
                        Список треків
                    </h3>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">
                        Знайдено: {sortedTracks.length}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <GenreSelect
                        value={selectedGenre}
                        onChange={setSelectedGenre}
                        genres={genres}
                        totalCount={tracks.length}
                    />

                    <div className="flex items-center gap-2">
                        <label htmlFor="sort-select" className="text-xs text-gray-500 dark:text-slate-400">
                            Сортувати:
                        </label>
                        <select
                            id="sort-select"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as "relevance" | "name" | "duration")}
                            className="text-xs font-medium bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer transition"
                        >
                            <option value="relevance">За релевантністю</option>
                            <option value="name">За назвою (А-Я)</option>
                            <option value="duration">За тривалістю</option>
                        </select>
                    </div>
                </div>
            </div>

            <TrackList tracks={sortedTracks} />
        </div>
    );
}
