import { Link } from "react-router";
import { Heart } from "lucide-react";
import type { Track } from "../types/track";
import { formatTime } from "../utils/formatTime";
import { useAppDispatch, useAppSelector } from "../store";
import { toggleFavorite, selectFavorites } from "../store/slices/favoritesSlice";
import { Button, ListItem } from "../ui";

interface TrackListProps {
  tracks: Track[];
}

export function TrackList({ tracks }: TrackListProps) {
  const favorites = useAppSelector(selectFavorites);
  const dispatch = useAppDispatch();

  return (
    <ul className="divide-y divide-border">
      {tracks.map((track) => {
        const isFav = favorites.some((fav) => fav.trackId === track.trackId);

        return (
          <li key={track.trackId}>
            <Link to={`/track/${track.trackId}`} className="block">
              <ListItem
                title={track.trackName}
                subtitle={track.artistName}
                imageUrl={track.artworkUrl100}
                imageAlt={track.trackName}
                badge={track.primaryGenreName}
                meta={formatTime(track.trackTimeMillis)}
                actions={
                  <Button
                    variant={isFav ? "danger" : "ghost"}
                    size="sm"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      dispatch(toggleFavorite(track));
                    }}
                    title={isFav ? "Прибрати з обраного" : "Додати в обране"}
                    aria-label={isFav ? "Прибрати з обраного" : "Додати в обране"}
                    className="px-2"
                  >
                    <Heart
                      className={`w-4 h-4 ${isFav ? "fill-current" : ""}`}
                    />
                  </Button>
                }
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
