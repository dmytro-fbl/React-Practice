import { useState } from "react";
import { TrackList } from "./TrackList";
import { GenreSelect } from "./GenreSelect";
import { DATA_TRACKS } from "../data/tracks";
import type { Track } from "../types/track";

interface FilteredListProps {
    tracks?: Track[];
}

export function FilteredList({ tracks = DATA_TRACKS }: FilteredListProps) {
    const [selectedGenre, setSelectedGenre] = useState<string>("All");

    const genres = Array.from(new Set(tracks.map((track) => track.primaryGenreName)));

    const filteredTracks = selectedGenre === "All"
        ? tracks
        : tracks.filter((track) => track.primaryGenreName === selectedGenre);

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Список треків
                    </h3>
                    <p className="text-sm font-semibold text-gray-900 mt-0.5">
                        Фільтрація за жанром
                    </p>
                </div>

                <GenreSelect
                    value={selectedGenre}
                    onChange={setSelectedGenre}
                    genres={genres}
                    totalCount={tracks.length}
                />
            </div>

            <TrackList tracks={filteredTracks} />
        </div>
    );
}