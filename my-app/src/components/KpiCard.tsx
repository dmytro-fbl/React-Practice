export interface MusicStatProps {
    title: string;
    value: string | number;
    change: string;
}


export function KpiCardMusic({title, value, change} : MusicStatProps) {
    return (
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
        {title}
      </h4>

      <div className="mt-3 flex items-baseline justify-between">
        <span className="text-2xl font-bold text-gray-900">
          {value}
        </span>
        <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
          {change}
        </span>
      </div>
    </div>
    );
}
