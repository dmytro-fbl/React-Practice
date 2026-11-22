import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useAppSelector } from "../store";
import { setFilters, resetFilters } from "../store/slices/filterSlice";
import { DEFAULT_FILTERS, type FilterFormValues } from "../types/filter";
import { useDispatch } from "react-redux";

export * from "../types/filter";

export function SearchFilters() {
    const filters = useAppSelector((state) => state.filters.values);
    const dispatch = useDispatch();
    
    const { register, watch, reset, getValues } = useForm<FilterFormValues>({
        defaultValues: filters,
        values: filters, 
    });

    useEffect(() => {
        const subscription = watch(() => {
            const current = getValues();
            dispatch(setFilters({
                term: current.term !== undefined ? current.term : DEFAULT_FILTERS.term,
                limit: Number(current.limit) || DEFAULT_FILTERS.limit,
                duration: current.duration || DEFAULT_FILTERS.duration,
            }));
        });
        return () => subscription.unsubscribe();
    }, [watch, getValues, dispatch]);
    const handleReset = () => {
        reset(DEFAULT_FILTERS);
        dispatch(resetFilters());
    };
    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm transition">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-400">
                    Панель фільтрів та пошуку
                </h3>
                <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-gray-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 transition cursor-pointer"
                >
                    Скинути фільтри
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Пошуковий запит */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-600 dark:text-slate-300">
                        Пошук (пісня або виконавець):
                    </label>
                    <input
                        type="text"
                        placeholder="Введіть назву пісні або виконавця..."
                        {...register("term")}
                        className="text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-slate-100 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition"
                    />
                </div>
                {/* Фільтри */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-600 dark:text-slate-300">
                        Тривалість пісні:
                    </label>
                    <select
                        {...register("duration")}
                        className="text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-slate-100 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer transition"
                    >
                        <option value="all">Усі треки</option>
                        <option value="short">Короткі (до 3 хв)</option>
                        <option value="medium">Середні (3–5 хв)</option>
                        <option value="long">Довгі (понад 5 хв)</option>
                    </select>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-600 dark:text-slate-300">
                        Кількість результатів:
                    </label>
                    <select
                        {...register("limit", { valueAsNumber: true })}
                        className="text-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-slate-100 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 cursor-pointer transition"
                    >
                        <option value={10}>10 треків</option>
                        <option value={15}>15 треків</option>
                        <option value={25}>25 треків</option>
                        <option value={50}>50 треків</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
