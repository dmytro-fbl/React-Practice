import React from "react";
import { Link } from "react-router";
import { ArrowLeft, Heart } from "lucide-react";
import { useAppSelector } from "../store";
import { selectFavorites } from "../store/slices/favoritesSlice";
import { TrackList } from "../components/TrackList";
import { ThemeToggle } from "../components/ThemeToggle";
import { Button, Badge, Card } from "../ui";

export const FavoritesPage: React.FC = () => {
  const favorites = useAppSelector(selectFavorites);

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-8 flex items-center justify-between">
        <Link to="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
            <span>Назад до дашборду</span>
          </Button>
        </Link>
        <ThemeToggle />
      </header>

      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 fill-danger text-danger" />
            <h1 className="text-3xl font-extrabold tracking-tight text-text-primary">
              Обрані треки
            </h1>
            <Badge variant="danger" size="md">
              {favorites.length}
            </Badge>
          </div>
          <p className="text-sm text-text-muted mt-1">
            Список ваших збережених композицій
          </p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <Card padding="lg" radius="lg" className="text-center">
          <Heart className="w-12 h-12 text-text-muted mx-auto mb-3 opacity-50" />
          <h3 className="text-lg font-bold text-text-primary">
            У вас ще немає збережених треків
          </h3>
          <p className="text-sm text-text-muted mt-1 max-w-sm mx-auto">
            Натискайте на сердечко біля будь-якої пісні в списку, щоб додати її
            сюди.
          </p>
          <div className="mt-6">
            <Link to="/">
              <Button variant="primary" size="md">
                Перейти до пошуку треків
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <Card padding="md" radius="lg">
          <TrackList tracks={favorites} />
        </Card>
      )}
    </div>
  );
};
