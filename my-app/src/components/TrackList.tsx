export interface Track {
    id: number;
    title: string;
    genre: string;
}

interface TrackListProps {
    tracks: Track[];
}

export function TrackList({ tracks }: TrackListProps) {
    if (tracks.length === 0) {
        return (
            <div className="py-8 text-center text-sm text-gray-400">
                Треків не знайдено
            </div>
        );
    }

    return (
        <ul className="divide-y divide-gray-100">
            {tracks.map((track) => (
                <li
                    key={track.id}
                    className="py-3 px-2 flex items-center justify-between rounded-xl hover:bg-gray-50/80 transition"
                >
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-gray-400 w-4 text-center">
                            {track.id}
                        </span>
                        <span className="text-sm font-medium text-gray-800">
                            {track.title}
                        </span>
                    </div>
                </li>
            ))}
        </ul>
    );
}
