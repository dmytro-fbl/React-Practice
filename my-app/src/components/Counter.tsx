import { useState } from "react";

export function Counter() {
    const [count, setCount] = useState<number>(0);

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm max-w-sm">
            <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Лічильник
                </h3>
            </div>

            <div className="my-5 text-center">
                <span className="text-4xl font-extrabold text-gray-900 tabular-nums">
                    {count}
                </span>
            </div>

            <div className="flex items-center justify-center gap-3">
                <button
                    type="button"
                    onClick={() => setCount(count - 1)}
                    className="w-11 h-11 flex items-center justify-center text-xl font-bold rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 active:scale-95 transition cursor-pointer"
                    aria-label="Зменшити"
                >
                    -
                </button>

                <button
                    type="button"
                    onClick={() => setCount(0)}
                    className="px-4 h-11 text-xs font-medium rounded-xl bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600 active:scale-95 transition cursor-pointer"
                >
                    Скинути
                </button>

                <button
                    type="button"
                    onClick={() => setCount(count + 1)}
                    className="w-11 h-11 flex items-center justify-center text-xl font-bold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 transition shadow-sm cursor-pointer"
                    aria-label="Збільшити"
                >
                    +
                </button>
            </div>
        </div>
    );
}