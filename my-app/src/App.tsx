import React, { useState } from "react";
import { useTracks } from "./hooks/useTracks";
import { useDebounce } from "./hooks/useDebounce";
import { ThemeToggle } from "./components/ToggleWidget";
import { FilteredList } from "./components/FilteredList";
import { KpiSection } from "./components/KpiSection";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage";
import {
  SearchFilters,
  DEFAULT_FILTERS,
  type FilterFormValues,
} from "./components/SearchFilters";

export const App: React.FC = () => {
  const [filters, setFilters] = useState<FilterFormValues>(DEFAULT_FILTERS);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const debouncedTerm = useDebounce(filters.term, 400);

  const { tracks, isLoading, error } = useTracks(
    debouncedTerm,
    filters.limit,
    filters.duration
  );

  return (
    <main
      className={`min-h-screen p-8 transition-colors duration-200 ${
        isDarkMode ? "dark bg-slate-950 text-slate-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <header className="mb-6 flex items-center justify-between">
          <h1
            className={`text-3xl font-extrabold tracking-tight ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Музичний дашборд
          </h1>
          <ThemeToggle
            isDark={isDarkMode}
            onToggle={() => setIsDarkMode((prev) => !prev)}
          />
        </header>

        <KpiSection tracks={tracks} />

        <div className="mt-8">
          <SearchFilters onFilterChange={setFilters} />
        </div>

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
    </main>
  );
};

export default App;
