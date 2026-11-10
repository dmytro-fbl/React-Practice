import { KpiCard } from "./KpiCard";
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
            <KpiCard title="Усього треків" value={lenTracks} change="з API" />
            <KpiCard title="Топ-виконавець" value={topArtist} change="найпопулярніший" />
            <KpiCard title="Середня тривалість" value={averageDurationText} change="хв:сек" />
        </section>
    );
}
