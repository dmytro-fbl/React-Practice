import { useState } from "react";
import { TrackList, type Track } from "./TrackList";
import { GenreSelect } from "./GenreSelect";

const TRACK_DATA: Track[] = [
    { id: 1, title: "Blinding Lights", genre: "Pop" },
    { id: 2, title: "Numb", genre: "Rock" },
    { id: 3, title: "Starboy", genre: "Pop" },
    { id: 4, title: "In the End", genre: "Rock" },
    { id: 5, title: "Lose Yourself", genre: "Hip-Hop" },
];

export function FilteredList() {
    const [selectedGenre, setSelectedGenre] = useState<string>("All");
    const filteredTracks = selectedGenre === "All"
        ? TRACK_DATA
        : TRACK_DATA.filter((track) => track.genre === selectedGenre);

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
                    totalCount={TRACK_DATA.length}
                />
            </div>

            <TrackList tracks={filteredTracks} />
        </div>
    );
}