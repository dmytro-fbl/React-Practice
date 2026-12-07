import { Music, User, Clock } from "lucide-react";
import { StatCard } from "../ui";
import type { Track } from "../types/track";
import { formatTime } from "../utils/formatTime";

interface KpiSectionProps {
  tracks: Track[];
}

export function KpiSection({ tracks }: KpiSectionProps) {
  const lenTracks = tracks.length;
  let averageTime = 0;

  if (lenTracks > 0) {
    let totalTime = 0;
    for (const track of tracks) {
      totalTime += track.trackTimeMillis;
    }
    averageTime = totalTime / lenTracks;
  }

  const averageDurationText = formatTime(averageTime);
  const topArtist = lenTracks > 0 ? tracks[0].artistName : "-";

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        title="Усього треків"
        value={lenTracks}
        badgeText="з API"
        badgeVariant="success"
        icon={<Music className="w-4 h-4" />}
      />
      <StatCard
        title="Топ-виконавець"
        value={topArtist}
        badgeText="найпопулярніший"
        badgeVariant="primary"
        icon={<User className="w-4 h-4" />}
      />
      <StatCard
        title="Середня тривалість"
        value={averageDurationText}
        badgeText="хв:сек"
        badgeVariant="neutral"
        icon={<Clock className="w-4 h-4" />}
      />
    </section>
  );
}
