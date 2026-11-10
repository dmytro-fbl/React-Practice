import React from "react";
import { useParams, Link } from "react-router";
import { useFetch } from "../hooks/useFetch";
import type { Track } from "../types/track";
import { formatTime } from "../utils/formatTime";
import { ThemeToggle } from "../components/ThemeToggle";
import { LoadingSpinner } from "../components/LoadingSpinner";

export const TrackDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();

    const url = id ? `https://itunes.apple.com/lookup?id=${id}` : "";

    const { data, isLoading, error } = useFetch<{ resultCount: number; results: Track[] }>(url);

    const track = data?.results?.[0];



    return (
        <div className="max-w-3xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
        >
          ← Назад до списку
        </Link>
        <ThemeToggle />
      </header>
      {/* 3. Стан завантаження */}
      {isLoading && <LoadingSpinner />}
      {!isLoading && (error || !track) && (
        <div className="p-10 text-center bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm">
          <div className="text-4xl mb-3">Результат пошуку</div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Трек не знайдено
          </h2>
          <p className="text-sm text-gray-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
            За вказаним ID ({id}) інформації в каталозі не знайдено або адреса введена неправильно.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-sm transition"
          >
            Повернутися на головну
          </Link>
        </div>
      )}
      {!isLoading && track && (
        <article className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm transition">
          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            {/* Обкладинка треку */}
            <img
              src={track.artworkUrl100.replace("100x100bb", "600x600bb")}
              alt={track.trackName}
              className="w-48 h-48 rounded-2xl object-cover shadow-md shrink-0"
            />
            <div className="flex-1 text-center sm:text-left">
              <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-full">
                {track.primaryGenreName}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mt-2">
                {track.trackName}
              </h1>
              <p className="text-lg font-medium text-gray-600 dark:text-slate-300 mt-1">
                {track.artistName}
              </p>
              {/* Аудіоплеєр */}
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
          {/* Розширені характеристики */}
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
          {/* Зовнішнє посилання на Apple Music */}
          {track.trackViewUrl && (
            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800 flex justify-end">
              <a
                href={track.trackViewUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
              >
                Відкрити в Apple Music 
              </a>
            </div>
          )}
        </article>
      )}
    </div>
  );
};