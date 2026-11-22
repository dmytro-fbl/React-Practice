import { useAppDispatch, useAppSelector } from "../store";
import { toggleTheme } from "../store/slices/themeSlice";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
    const isDark = useAppSelector((state) => state.theme.isDark);
    const dispatch = useAppDispatch();

    return (
        <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                isDark
                    ? "bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700 shadow-sm"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 shadow-xs"
            }`}
        >
            {isDark ? (
                <>
                    <Sun className="w-3.5 h-3.5 text-yellow-400" />
                    <span>Світла тема</span>
                </>
            ) : (
                <>
                    <Moon className="w-3.5 h-3.5 text-slate-600" />
                    <span>Темна тема</span>
                </>
            )}
        </button>
    );
}
