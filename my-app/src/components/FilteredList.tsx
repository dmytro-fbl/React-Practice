import { useState } from "react";

interface Track {
    id: number;
    title: string;
    genre: string;
}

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

                <div className="flex items-center gap-2">
                    <label htmlFor="genre-select" className="text-xs text-gray-500">
                        Жанр:
                    </label>
                    <select
                        id="genre-select"
                        value={selectedGenre}
                        onChange={(event) => setSelectedGenre(event.target.value)}
                        className="text-xs font-medium bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer transition"
                    >
                        <option value="All">Усі жанри ({TRACK_DATA.length})</option>
                        <option value="Pop">Pop</option>
                        <option value="Rock">Rock</option>
                        <option value="Hip-Hop">Hip-Hop</option>
                    </select>
                </div>
            </div>

            <ul className="divide-y divide-gray-100">
                {filteredTracks.map((track) => (
                    <li
                        key={track.id}
                        className="py-3 px-2 flex items-center justify-between rounded-xl hover:bg-gray-50/80 transition"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-medium text-gray-400 w-4 text-center">
                                {track.id}
                            </span>
                            <span className="text-sm font-medium text-gray-800">
                                {track.title}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}