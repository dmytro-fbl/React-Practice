import React from "react";
import { Link } from "react-router";
import { useTracks } from "../hooks/useTracks";
import { useDebounce } from "../hooks/useDebounce";
import { useAppSelector } from "../store";
import { selectFilters } from "../store/slices/filterSlice";
import { selectFavoritesCount } from "../store/slices/favoritesSlice";
import { ThemeToggle } from "../components/ThemeToggle";
import { FilteredList } from "../components/FilteredList";
import { KpiSection } from "../components/KpiSection";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { ErrorMessage } from "../components/ErrorMessage";
import { SearchFilters } from "../components/SearchFilters";
import { GenreChartWidget } from "../components/GenreChartWidget";
import { Heart } from "lucide-react";

export const DashboardPage: React.FC = () => {
    const filters = useAppSelector(selectFilters);
    const favoritesCount = useAppSelector(selectFavoritesCount);

    const debouncedTerm = useDebounce(filters.term, 400);

    const { tracks, isLoading, error } = useTracks(
        debouncedTerm,
        filters.limit,
        filters.duration
    );

    return (
        <div className="max-w-5xl mx-auto">
            <header className="mb-6 flex items-center justify-between">
                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                    Музичний дашборд
                </h1>

                <div className="flex items-center gap-3">
                    {/* Кнопка переходу на сторінку "Обране" */}
                    <Link
                        to="/favorites"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700 transition cursor-pointer shadow-xs"
                    >
                        <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                        <span>Обране</span>
                        {favoritesCount > 0 && (
                            <span className="px-1.5 py-0.2 bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 text-xs font-bold rounded-full">
                                {favoritesCount}
                            </span>
                        )}
                    </Link>
                    <ThemeToggle />
                </div>
            </header>

            <KpiSection tracks={tracks} />

            <div className="mt-8">
                <SearchFilters />
            </div>

            {!isLoading && !error && tracks.length > 0 && (
                <div className="mt-8">
                    <GenreChartWidget tracks={tracks} />
                </div>
            )}

            <div className="mt-6">
                {isLoading && <LoadingSpinner />}
                {error && <ErrorMessage message={error} />}

                {!isLoading && !error && tracks.length === 0 && (
                    <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm transition">
                        <p className="text-gray-500 dark:text-slate-400 text-sm">
                            За вашим запитом треків не знайдено. Спробуйте змінити пошуковий запит або скинути фільтри.
                        </p>
                    </div>
                )}

                {!isLoading && !error && tracks.length > 0 && (
                    <FilteredList tracks={tracks} />
                )}
            </div>
        </div>
    );
};