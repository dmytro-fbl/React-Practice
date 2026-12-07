import React from "react";
import { Link } from "react-router";
import { Heart } from "lucide-react";
import { useTracks } from "../hooks/useTracks";
import { useDebounce } from "../hooks/useDebounce";
import { useAppSelector } from "../store";
import { selectFilters } from "../store/slices/filterSlice";
import { selectFavoritesCount } from "../store/slices/favoritesSlice";
import { ThemeToggle } from "../components/ThemeToggle";
import { FilteredList } from "../components/FilteredList";
import { KpiSection } from "../components/KpiSection";
import { SearchFilters } from "../components/SearchFilters";
import { GenreChartWidget } from "../components/GenreChartWidget";
import { Button, Badge, Card, Spinner, Alert } from "../ui";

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
      <header className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-text-primary">
          Музичний дашборд
        </h1>

        <div className="flex items-center gap-3">
          <Link to="/favorites">
            <Button variant="secondary" size="sm">
              <Heart
                className={`w-3.5 h-3.5 ${
                  favoritesCount > 0
                    ? "fill-danger text-danger"
                    : "text-text-muted"
                }`}
              />
              <span>Обране</span>
              {favoritesCount > 0 && (
                <Badge variant="danger" size="sm">
                  {favoritesCount}
                </Badge>
              )}
            </Button>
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
        {isLoading && (
          <Card padding="lg" radius="lg" className="flex justify-center">
            <Spinner size="lg" label="Завантаження треків..." />
          </Card>
        )}

        {error && (
          <Alert
            variant="danger"
            title="Не вдалося завантажити дані"
            message={error}
          />
        )}

        {!isLoading && !error && tracks.length === 0 && (
          <Card padding="lg" radius="lg" className="text-center">
            <p className="text-text-muted text-sm">
              За вашим запитом треків не знайдено. Спробуйте змінити пошуковий
              запит або скинути фільтри.
            </p>
          </Card>
        )}

        {!isLoading && !error && tracks.length > 0 && (
          <FilteredList tracks={tracks} />
        )}
      </div>
    </div>
  );
};
