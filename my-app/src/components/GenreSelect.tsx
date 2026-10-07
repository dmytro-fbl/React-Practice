interface GenreSelectProps {
    value: string;
    onChange: (value: string) => void;
    genres: string[];
    totalCount: number;
}

export function GenreSelect({ value, onChange, genres, totalCount }: GenreSelectProps) {
    return (
        <div className="flex items-center gap-2">
            <label htmlFor="genre-select" className="text-xs text-gray-500">
                Жанр:
            </label>
            <select
                id="genre-select"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="text-xs font-medium bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer transition"
            >
                <option value="All">Усі жанри ({totalCount})</option>
                {genres.map((genre) => (
                    <option key={genre} value={genre}>
                        {genre}
                    </option>
                ))}
            </select>
        </div>
    );
}
