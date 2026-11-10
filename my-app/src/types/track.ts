export interface Track {
    trackId: number;
    trackName: string;
    artistName: string;
    collectionName?: string;
    primaryGenreName: string;
    trackTimeMillis: number;
    artworkUrl100: string;
    previewUrl?: string;
    releaseDate?: string;
    trackPrice?: number;
    currency?: string;
    trackViewUrl?: string;
    country?: string;
}
