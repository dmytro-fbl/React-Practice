import React, { useState } from "react";
import { useTracks } from "./hooks/useTracks";
import { ThemeToggle } from "./components/ToggleWidget";
import { FilteredList } from "./components/FilteredList";
import { KpiSection } from "./components/KpiSection";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage";

export const App: React.FC = () => {
  const { tracks, isLoading, error } = useTracks();
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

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

        {/* Контейнер сітки для карток */}
        <KpiSection tracks={tracks} />

        <div className="mt-8">
          {isLoading && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}

          {/* Список треків з фільтром та сортуванням */}
          {!isLoading && !error && (
            <FilteredList tracks={tracks} />
          )}
        </div>
      </div>
    </main>
  );
};

export default App;
