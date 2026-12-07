import { Select } from "../ui";

interface GenreSelectProps {
  value: string;
  onChange: (value: string) => void;
  genres: string[];
  totalCount: number;
}

export function GenreSelect({
  value,
  onChange,
  genres,
  totalCount,
}: GenreSelectProps) {
  const options = [
    { value: "All", label: `Усі жанри (${totalCount})` },
    ...genres.map((genre) => ({ value: genre, label: genre })),
  ];

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="genre-select" className="text-xs text-text-muted shrink-0">
        Жанр:
      </label>
      <Select
        id="genre-select"
        size="sm"
        value={value}
        options={options}
        onChange={(event) => onChange(event.target.value)}
        className="w-auto"
      />
    </div>
  );
}
