import React from "react";
import { useParams, Link } from "react-router";
import { ThemeToggle } from "../components/ThemeToggle";

export const TrackDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();

    return (
        <div className="max-w-3xl mx-auto">
            <header className="mb-8 flex items-center justify-between">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
                >
                    Назад до списку
                </Link>
                <ThemeToggle />
            </header>
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Сторінка деталей треку
                </h2>
                <p className="mt-2 text-gray-600 dark:text-slate-400">
                    ID обраного треку з URL: <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{id}</span>
                </p>
            </div>
        </div>
    );
};