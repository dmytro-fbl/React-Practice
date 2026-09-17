import React from "react";
import { KpiCardMusic } from "./components/KpiCard";
import { Counter } from "./components/Counter";
import { ToggleWidget } from "./components/ToggleWidget";
import { FilteredList } from "./components/FilteredList";

export const App: React.FC = () => {

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Музичний дашборд
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Огляд ключових показників фонотеки
          </p>
        </header>

        {/* Контейнер сітки для карток */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KpiCardMusic
            title="Усього треків"
            value={1250}
            change="+15% за місяць"
          />

          <KpiCardMusic
            title="Найпопулярніший трек"
            value="Don't Worry Be Happy"
            change="стабільно"
          />

          <KpiCardMusic
            title="Середня тривалість треку"
            value="3:42 хв"
            change="-4% з минулого року"
          />
        </section>

        {/* Секція віджетів та взаємодії */}
        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Counter />
          <ToggleWidget />
        </section>

        {/* Секція списку треків */}
        <section className="mt-8">
          <FilteredList />
        </section>
      </div>
    </main>
  );
}

export default App
