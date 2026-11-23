import React from "react";
import { Link } from "react-router";
import { useAppSelector } from "../store";
import { selectFavorites } from "../store/slices/favoritesSlice";
import { TrackList } from "../components/TrackList";
import { ThemeToggle } from "../components/ThemeToggle";
import { ArrowLeft, Heart } from "lucide-react";

export const FavoritesPage: React.FC = () => {
    const favorites = useAppSelector(selectFavorites);

    return(
        <div className="max-w-5xl mx-auto">
            {/* Верхня навігація: кнопка «Назад», назва сторінки та тема */}
            <header className="mb-8 flex items-center justify-between">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Назад до дашборду
                </Link>
                <ThemeToggle />
            </header>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white flex items-center gap-3">
                        <Heart className="w-8 h-8 fill-red-500 text-red-500" />
                        Обрані треки
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
                        Список ваших збережених композицій ({favorites.length})
                    </p>
                </div>
            </div>
            {/* 2. Якщо список порожній */}
            {favorites.length === 0 ? (
                <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
                    <Heart className="w-12 h-12 text-gray-300 dark:text-slate-600 mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-gray-800 dark:text-slate-200">
                        У вас ще немає збережених треків
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                        Натискайте на сердечко біля будь-якої пісні в списку, щоб додати її сюди.
                    </p>
                    <Link
                        to="/"
                        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-sm transition"
                    >
                        Знайти пісні
                    </Link>
                </div>
            ) : (
                /* 3. Якщо є обрані треки — відображаємо їх у списку */
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm transition">
                    <TrackList tracks={favorites} />
                </div>
            )}
        </div>
    );
}