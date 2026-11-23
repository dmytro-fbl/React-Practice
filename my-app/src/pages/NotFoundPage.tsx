import React from "react";
import { Link } from "react-router";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { ThemeToggle } from "../components/ThemeToggle";

export const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <header className="mb-8 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          На головну
        </Link>
        <ThemeToggle />
      </header>

      <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
          <AlertCircle className="w-8 h-8" />
        </div>

        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Помилка 404
        </span>

        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-2">
          Сторінку або трек не знайдено
        </h1>

        <p className="text-sm text-gray-500 dark:text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
          За вказаною адресою нічого немає, ID треку не існує або посилання застаріло.
        </p>

        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-sm transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Повернутися до музичного дашборду
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
