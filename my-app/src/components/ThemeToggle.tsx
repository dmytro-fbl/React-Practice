import { useAppDispatch, useAppSelector } from "../store";
import { toggleTheme } from "../store/slices/themeSlice";

export function ThemeToggle() {
    const isDark = useAppSelector((state) => state.theme.isDark);

    const dispatch = useAppDispatch();

    return (
        <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                isDark
                    ? "bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700 shadow-sm"
                    : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100 shadow-xs"
            }`}
        >
            <span>{isDark ? "Світла тема" : "Темна тема"}</span>
        </button>
    );
}
