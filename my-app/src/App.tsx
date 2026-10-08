import React from "react";
import { useTracks } from "./hooks/useTracks";
import { Counter } from "./components/Counter";
import { ToggleWidget } from "./components/ToggleWidget";
import { FilteredList } from "./components/FilteredList";
import { KpiSection } from "./components/KpiSection";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { ErrorMessage } from "./components/ErrorMessage";

export const App: React.FC = () => {

  const { tracks, isLoading, error } = useTracks();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Музичний дашборд
          </h1>
        </header>

        {/* Контейнер сітки для карток */}
        <KpiSection tracks={tracks} />
        {isLoading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}

        {/* Секція віджетів та взаємодії */}
        {!isLoading && !error && (
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Counter />
            <ToggleWidget />
            <div className="md:col-span-2">
              <FilteredList tracks={tracks} />
            </div>
          </section>
        )}


      </div>
    </main>
  );
}

export default App
