import React from "react";
import { useParams, Link } from "react-router";
import { Heart, ArrowLeft, ExternalLink } from "lucide-react";
import { useTrackDetail } from "../hooks/useTrackDetail";
import { formatTime } from "../utils/formatTime";
import { ThemeToggle } from "../components/ThemeToggle";
import { useAppDispatch, useAppSelector } from "../store";
import { toggleFavorite, selectFavorites } from "../store/slices/favoritesSlice";
import { NotFoundPage } from "./NotFoundPage";
import { Button, Badge, Card, Spinner } from "../ui";

export const TrackDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { track, isLoading, isNotFound } = useTrackDetail(id);

  const favorites = useAppSelector(selectFavorites);
  const dispatch = useAppDispatch();

  if (isNotFound) {
    return <NotFoundPage />;
  }

  const isFav = track
    ? favorites.some((fav) => fav.trackId === track.trackId)
    : false;

  return (
    <div className="max-w-3xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <Link to="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4" />
            <span>Назад до списку</span>
          </Button>
        </Link>
        <ThemeToggle />
      </header>

      {isLoading && (
        <Card padding="lg" radius="xl" className="flex justify-center">
          <Spinner size="lg" label="Завантаження треку..." />
        </Card>
      )}

      {track && (
        <Card padding="lg" radius="xl">
          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <img
              src={track.artworkUrl100.replace("100x100bb", "600x600bb")}
              alt={track.trackName}
              className="w-48 h-48 rounded-lg object-cover shadow-md shrink-0"
            />

            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-between gap-3">
                <Badge variant="primary" size="md">
                  {track.primaryGenreName}
                </Badge>

                <Button
                  variant={isFav ? "danger" : "secondary"}
                  size="sm"
                  onClick={() => dispatch(toggleFavorite(track))}
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${isFav ? "fill-current" : ""}`}
                  />
                  <span>{isFav ? "В обраному" : "Додати в обране"}</span>
                </Button>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary mt-3">
                {track.trackName}
              </h1>
              <p className="text-lg font-medium text-text-secondary mt-1">
                {track.artistName}
              </p>

              {track.previewUrl && (
                <div className="mt-5">
                  <p className="text-xs font-medium text-text-muted mb-1">
                    Прослухати фрагмент:
                  </p>
                  <audio controls src={track.previewUrl} className="w-full h-10">
                    Ваш браузер не підтримує аудіо елемент.
                  </audio>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border">
            <div>
              <span className="text-xs text-text-muted block">Альбом</span>
              <span className="text-sm font-semibold text-text-primary">
                {track.collectionName || "Сингл"}
              </span>
            </div>

            <div>
              <span className="text-xs text-text-muted block">Тривалість</span>
              <span className="text-sm font-semibold text-text-primary">
                {formatTime(track.trackTimeMillis)}
              </span>
            </div>

            <div>
              <span className="text-xs text-text-muted block">Дата релізу</span>
              <span className="text-sm font-semibold text-text-primary">
                {track.releaseDate
                  ? new Date(track.releaseDate).toLocaleDateString("uk-UA")
                  : "-"}
              </span>
            </div>

            <div>
              <span className="text-xs text-text-muted block">Ціна треку</span>
              <span className="text-sm font-semibold text-text-primary">
                {track.trackPrice
                  ? `${track.trackPrice} ${track.currency || "USD"}`
                  : "Безкоштовно"}
              </span>
            </div>
          </div>

          {track.trackViewUrl && (
            <div className="mt-6 pt-4 border-t border-border flex justify-end">
              <a
                href={track.trackViewUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-text hover:underline transition"
              >
                <span>Відкрити в Apple Music</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};
