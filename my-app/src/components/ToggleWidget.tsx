import { useState } from "react";

export function ToggleWidget() {
    const [isStudioMode, setIsStudioMode] = useState<boolean>(false);

    const handleToggle = () => {
        setIsStudioMode((prev) => !prev);
    };

    return (
        <div
            className={`p-6 rounded-2xl border transition-all duration-200 shadow-sm max-w-sm ${
                isStudioMode
                    ? "bg-slate-900 border-slate-700 text-white"
                    : "bg-white border-gray-200 text-gray-900"
            }`}
        >
            <div className="flex items-center justify-between mb-4">
                <h3
                    className={`text-xs font-semibold uppercase tracking-wider ${
                        isStudioMode ? "text-slate-400" : "text-gray-400"
                    }`}
                >
                    Режим відображення
                </h3>
            </div>

            <div className="flex items-center justify-between">
                <div>
                    <p
                        className={`text-sm font-semibold ${
                            isStudioMode ? "text-slate-100" : "text-gray-800"
                        }`}
                    >
                        {isStudioMode ? "Темний стиль" : "Світлий стиль"}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleToggle}
                    className={`px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer active:scale-95 ${
                        isStudioMode
                            ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm"
                            : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                    }`}
                >
                    {isStudioMode ? "Вимкнути" : "Увімкнути"}
                </button>
            </div>
        </div>
    );
}