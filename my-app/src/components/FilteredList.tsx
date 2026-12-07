import { useState } from "react";
import { TrackList } from "./TrackList";
import { GenreSelect } from "./GenreSelect";
import type { Track } from "../types/track";
import { Card, Badge, Select } from "../ui";

interface FilteredListProps {
  tracks: Track[];
}

const SORT_OPTIONS = [
  { value: "relevance", label: "За релевантністю" },
  { value: "name", label: "За назвою (А-Я)" },
  { value: "duration", label: "За тривалістю" },
];

export function FilteredList({ tracks }: FilteredListProps) {
  const [selectedGenre, setSelectedGenre] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"relevance" | "name" | "duration">(
    "relevance"
  );

  const genres = Array.from(
    new Set(tracks.map((track) => track.primaryGenreName))
  );

  const filteredTracks =
    selectedGenre === "All"
      ? tracks
      : tracks.filter((track) => track.primaryGenreName === selectedGenre);

  const sortedTracks = [...filteredTracks].sort((a, b) => {
    if (sortBy === "name") {
      return a.trackName.localeCompare(b.trackName);
    }
    if (sortBy === "duration") {
      return a.trackTimeMillis - b.trackTimeMillis;
    }
    return 0;
  });

  return (
    <Card padding="md" radius="lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Список треків
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-sm font-semibold text-text-primary">Знайдено</p>
            <Badge variant="neutral" size="sm">
              {sortedTracks.length}
            </Badge>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <GenreSelect
            value={selectedGenre}
            onChange={setSelectedGenre}
            genres={genres}
            totalCount={tracks.length}
          />

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-select"
              className="text-xs text-text-muted shrink-0"
            >
              Сортувати:
            </label>
            <Select
              id="sort-select"
              size="sm"
              value={sortBy}
              options={SORT_OPTIONS}
              onChange={(e) =>
                setSortBy(
                  e.target.value as "relevance" | "name" | "duration"
                )
              }
              className="w-auto"
            />
          </div>
        </div>
      </div>

      <TrackList tracks={sortedTracks} />
    </Card>
  );
}
