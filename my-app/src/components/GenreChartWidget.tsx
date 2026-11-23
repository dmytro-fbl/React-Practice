import type { Track } from "../types/track";
import { useAppDispatch, useAppSelector } from "../store";
import { setChartType, selectChartType } from "../store/slices/chartSlice";
import { selectIsDark } from "../store/slices/themeSlice";

import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon } from "lucide-react";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

interface GenreChartWidgetProps {
    tracks: Track[];
}

const COLORS = [
    "#6366f1", // Indigo
    "#ec4899", // Pink
    "#8b5cf6", // Purple
    "#06b6d4", // Cyan
    "#10b981", // Emerald
    "#f59e0b", // Amber
    "#ef4444", // Red
    "#3b82f6", // Blue
]

export function GenreChartWidget({tracks}: GenreChartWidgetProps){
    const chartType = useAppSelector(selectChartType);
    const isDark = useAppSelector(selectIsDark);
    const dispatch = useAppDispatch();

    const genereCounts = tracks.reduce<Record<string, number>>((acc, track) => {
        const genre = track.primaryGenreName || "Інше";
        acc[genre] = (acc[genre] || 0) + 1;
        return acc;
    }, {});

    const chartData = Object.entries(genereCounts)
        .map(([genre, count]) => ({genre, count}))
        .sort((a, b) => b.count - a.count);
    
    if(tracks.length === 0){
        return null;
    }

    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm transition">
            {/* Верхня панель: назва віджета та перемикач типів */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-400">
                        Аналітика даних
                    </h3>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">
                        Розподіл треків за жанрами
                    </p>
                </div>
                {/* Перемикач типів графіка ( */}
                <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-slate-800 rounded-xl">
                    <button
                        type="button"
                        onClick={() => dispatch(setChartType("bar"))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                            chartType === "bar"
                                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-xs"
                                : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
                        }`}
                        title="Стовпчиковий графік"
                    >
                        <BarChart3 className="w-3.5 h-3.5" />
                        <span>Стовпчики</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => dispatch(setChartType("line"))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                            chartType === "line"
                                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-xs"
                                : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
                        }`}
                        title="Лінійний графік"
                    >
                        <LineChartIcon className="w-3.5 h-3.5" />
                        <span>Лінія</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => dispatch(setChartType("pie"))}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                            chartType === "pie"
                                ? "bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-xs"
                                : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
                        }`}
                        title="Кругова діаграма"
                    >
                        <PieChartIcon className="w-3.5 h-3.5" />
                        <span>Кругова</span>
                    </button>
                </div>
            </div>
            {/* Область малювання графіка */}
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    {chartType === "bar" ? (
                        /* 1. Стовпчиковий графік */
                        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#334155" : "#e2e8f0"} />
                            <XAxis
                                dataKey="genre"
                                stroke={isDark ? "#94a3b8" : "#64748b"}
                                fontSize={11}
                                interval={0}
                                angle={-25}
                                textAnchor="end"
                            />
                            <YAxis stroke={isDark ? "#94a3b8" : "#64748b"} fontSize={11} allowDecimals={false} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                                    borderColor: isDark ? "#334155" : "#cbd5e1",
                                    borderRadius: "12px",
                                    fontSize: "12px",
                                    color: isDark ? "#f8fafc" : "#0f172a",
                                }}
                            />
                            <Bar dataKey="count" name="Кількість треків" radius={[6, 6, 0, 0]}>
                                {chartData.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    ) : chartType === "line" ? (
                        /* 2. Лінійний графік */
                        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#334155" : "#e2e8f0"} />
                            <XAxis
                                dataKey="genre"
                                stroke={isDark ? "#94a3b8" : "#64748b"}
                                fontSize={11}
                                interval={0}
                                angle={-25}
                                textAnchor="end"
                            />
                            <YAxis stroke={isDark ? "#94a3b8" : "#64748b"} fontSize={11} allowDecimals={false} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                                    borderColor: isDark ? "#334155" : "#cbd5e1",
                                    borderRadius: "12px",
                                    fontSize: "12px",
                                    color: isDark ? "#f8fafc" : "#0f172a",
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="count"
                                name="Кількість треків"
                                stroke="#6366f1"
                                strokeWidth={3}
                                dot={{ fill: "#6366f1", r: 5 }}
                                activeDot={{ r: 7 }}
                            />
                        </LineChart>
                    ) : (
                        /* 3. Кругова діаграма */
                        <PieChart>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: isDark ? "#0f172a" : "#ffffff",
                                    borderColor: isDark ? "#334155" : "#cbd5e1",
                                    borderRadius: "12px",
                                    fontSize: "12px",
                                    color: isDark ? "#f8fafc" : "#0f172a",
                                }}
                            />
                            <Pie
                                data={chartData}
                                dataKey="count"
                                nameKey="genre"
                                cx="50%"
                                cy="50%"
                                outerRadius={80}
                                label={({ name, percent }: { name?: string; percent?: number }) =>
                                    `${name || ""} (${((percent || 0) * 100).toFixed(0)}%)`
                                }
                            >
                                {chartData.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    )}
                </ResponsiveContainer>
            </div>
        </div>
    );
}
