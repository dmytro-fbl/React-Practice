import { Link } from "react-router";
import type { Track } from "../types/track";
import { formatTime } from "../utils/formatTime";
import { useAppDispatch, useAppSelector } from "../store";
import { toggleFavorite, selectFavorites } from "../store/slices/favoritesSlice";
import { Heart } from "lucide-react";

interface TrackListProps {
    tracks: Track[];
}

export function TrackList({ tracks }: TrackListProps) {
    const favorites = useAppSelector(selectFavorites);
    const dispatch = useAppDispatch();

    return (
        <ul className="divide-y divide-gray-100 dark:divide-slate-800">
            {tracks.map((track) => {
                const isFav = favorites.some((fav) => fav.trackId === track.trackId);

                return (
                    <li key={track.trackId}>
                        <Link
                            to={`/track/${track.trackId}`}
                            className="py-3 px-3 flex items-center justify-between rounded-xl hover:bg-gray-50/80 dark:hover:bg-slate-800/60 transition duration-150 gap-4 group cursor-pointer"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                {track.artworkUrl100 ? (
                                    <img
                                        src={track.artworkUrl100}
                                        alt={track.trackName}
                                        className="w-11 h-11 rounded-lg object-cover shadow-xs shrink-0"
                                    />
                                ) : (
                                    <div className="w-11 h-11 rounded-lg bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-gray-400 dark:text-slate-500 shrink-0" />
                                )}
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-gray-900 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                                        {track.trackName}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-slate-400 truncate mt-0.5">
                                        {track.artistName}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        dispatch(toggleFavorite(track));
                                    }}
                                    className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                                    title={isFav ? "Видалити з обраного" : "Додати в обране"}
                                >
                                    <Heart
                                        className={`w-4 h-4 transition ${
                                            isFav
                                                ? "fill-red-500 text-red-500 scale-110"
                                                : "text-gray-400 dark:text-slate-500 hover:text-red-500"
                                        }`}
                                    />
                                </button>

                                <span className="text-xs px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-medium rounded-full">
                                    {track.primaryGenreName}
                                </span>
                                <span className="text-xs text-gray-400 dark:text-slate-500 font-medium tabular-nums w-14 text-right">
                                    {formatTime(track.trackTimeMillis)}
                                </span>
                                <span className="text-gray-300 dark:text-slate-600 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 group-hover:translate-x-1 transition text-sm">
                                    →
                                </span>
                            </div>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
