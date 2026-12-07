import type { Track } from "../types/track";
import { useAppDispatch, useAppSelector } from "../store";
import { setChartType, selectChartType } from "../store/slices/chartSlice";
import { Card, Button } from "../ui";
import {
  BarChart3,
  LineChart as LineChartIcon,
  PieChart as PieChartIcon,
} from "lucide-react";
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
  "#6366f1",
  "#ec4899",
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#3b82f6",
];

const TOOLTIP_STYLE = {
  backgroundColor: "var(--color-surface)",
  borderColor: "var(--color-border)",
  borderRadius: "var(--radius-md)",
  fontSize: "12px",
  color: "var(--color-text-primary)",
};

export function GenreChartWidget({ tracks }: GenreChartWidgetProps) {
  const chartType = useAppSelector(selectChartType);
  const dispatch = useAppDispatch();

  const genreCounts = tracks.reduce<Record<string, number>>((acc, track) => {
    const genre = track.primaryGenreName || "Інше";
    acc[genre] = (acc[genre] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(genreCounts)
    .map(([genre, count]) => ({ genre, count }))
    .sort((a, b) => b.count - a.count);

  if (tracks.length === 0) {
    return null;
  }

  return (
    <Card padding="md" radius="lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Аналітика даних
          </h3>
          <p className="text-sm font-semibold text-text-primary mt-0.5">
            Розподіл треків за жанрами
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-surface-muted rounded-md">
          <Button
            variant={chartType === "bar" ? "primary" : "ghost"}
            size="sm"
            onClick={() => dispatch(setChartType("bar"))}
            title="Стовпчиковий графік"
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Стовпчики</span>
          </Button>
          <Button
            variant={chartType === "line" ? "primary" : "ghost"}
            size="sm"
            onClick={() => dispatch(setChartType("line"))}
            title="Лінійний графік"
          >
            <LineChartIcon className="w-3.5 h-3.5" />
            <span>Лінія</span>
          </Button>
          <Button
            variant={chartType === "pie" ? "primary" : "ghost"}
            size="sm"
            onClick={() => dispatch(setChartType("pie"))}
            title="Кругова діаграма"
          >
            <PieChartIcon className="w-3.5 h-3.5" />
            <span>Кругова</span>
          </Button>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "bar" ? (
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
              />
              <XAxis
                dataKey="genre"
                stroke="var(--color-text-muted)"
                fontSize={11}
                interval={0}
                angle={-25}
                textAnchor="end"
              />
              <YAxis
                stroke="var(--color-text-muted)"
                fontSize={11}
                allowDecimals={false}
              />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Bar
                dataKey="count"
                name="Кількість треків"
                radius={[6, 6, 0, 0]}
              >
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          ) : chartType === "line" ? (
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
              />
              <XAxis
                dataKey="genre"
                stroke="var(--color-text-muted)"
                fontSize={11}
                interval={0}
                angle={-25}
                textAnchor="end"
              />
              <YAxis
                stroke="var(--color-text-muted)"
                fontSize={11}
                allowDecimals={false}
              />
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Line
                type="monotone"
                dataKey="count"
                name="Кількість треків"
                stroke="var(--color-primary)"
                strokeWidth={3}
                dot={{ fill: "var(--color-primary)", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          ) : (
            <PieChart>
              <Tooltip contentStyle={TOOLTIP_STYLE} />
              <Pie
                data={chartData}
                dataKey="count"
                nameKey="genre"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label={({
                  name,
                  percent,
                }: {
                  name?: string;
                  percent?: number;
                }) => `${name || ""} (${((percent || 0) * 100).toFixed(0)}%)`}
              >
                {chartData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
