import React from "react";
import { useParams, Link } from "react-router";
import { useTrackDetail } from "../hooks/useTrackDetail";
import { formatTime } from "../utils/formatTime";
import { ThemeToggle } from "../components/ThemeToggle";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useAppDispatch, useAppSelector } from "../store";
import { toggleFavorite } from "../store/slices/favoritesSlice";
import { NotFoundPage } from "./NotFoundPage";
import { Heart, ArrowLeft, ExternalLink } from "lucide-react";

export const TrackDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { track, isLoading, isNotFound } = useTrackDetail(id);

  const favorites = useAppSelector((state) => state.favorites.items);
  const dispatch = useAppDispatch();

  if (isNotFound) {
    return <NotFoundPage />;
  }

  const isFav = track ? favorites.some((fav) => fav.trackId === track.trackId) : false;

  return (
    <div className="max-w-3xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Назад до списку
        </Link>
        <ThemeToggle />
      </header>

      {isLoading && <LoadingSpinner />}

      {track && (
        <article className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm transition">
          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <img
              src={track.artworkUrl100.replace("100x100bb", "600x600bb")}
              alt={track.trackName}
              className="w-48 h-48 rounded-2xl object-cover shadow-md shrink-0"
            />

            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-between gap-3">
                <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-full">
                  {track.primaryGenreName}
                </span>

                <button
                  type="button"
                  onClick={() => dispatch(toggleFavorite(track))}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                    isFav
                      ? "bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-100"
                      : "bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 hover:bg-gray-100"
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-red-500 text-red-500" : ""}`} />
                  <span>{isFav ? "В обраному" : "Додати в обране"}</span>
                </button>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mt-3">
                {track.trackName}
              </h1>
              <p className="text-lg font-medium text-gray-600 dark:text-slate-300 mt-1">
                {track.artistName}
              </p>

              {track.previewUrl && (
                <div className="mt-5">
                  <p className="text-xs font-medium text-gray-400 dark:text-slate-500 mb-1">
                    Прослухати фрагмент:
                  </p>
                  <audio controls src={track.previewUrl} className="w-full h-10">
                    Ваш браузер не підтримує аудіо елемент.
                  </audio>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-gray-100 dark:border-slate-800">
            <div>
              <span className="text-xs text-gray-400 dark:text-slate-500 block">Альбом</span>
              <span className="text-sm font-semibold text-gray-800 dark:text-slate-200">
                {track.collectionName || "Сингл"}
              </span>
            </div>

            <div>
              <span className="text-xs text-gray-400 dark:text-slate-500 block">Тривалість</span>
              <span className="text-sm font-semibold text-gray-800 dark:text-slate-200">
                {formatTime(track.trackTimeMillis)}
              </span>
            </div>

            <div>
              <span className="text-xs text-gray-400 dark:text-slate-500 block">Дата релізу</span>
              <span className="text-sm font-semibold text-gray-800 dark:text-slate-200">
                {track.releaseDate ? new Date(track.releaseDate).toLocaleDateString("uk-UA") : "-"}
              </span>
            </div>

            <div>
              <span className="text-xs text-gray-400 dark:text-slate-500 block">Ціна треку</span>
              <span className="text-sm font-semibold text-gray-800 dark:text-slate-200">
                {track.trackPrice ? `${track.trackPrice} ${track.currency || "USD"}` : "Безкоштовно"}
              </span>
            </div>
          </div>

          {track.trackViewUrl && (
            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800 flex justify-end">
              <a
                href={track.trackViewUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
              >
                <span>Відкрити в Apple Music</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </article>
      )}
    </div>
  );
};
