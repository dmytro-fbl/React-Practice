import { useFetch } from "./useFetch";
import type { Track } from "../types/track";

const ITUNES_LOOKUP_URL = "https://itunes.apple.com/lookup";

interface iTunesLookupResponse {
  resultCount: number;
  results: Track[];
}

export function useTrackDetail(id: string | undefined) {
  const isValidId = Boolean(id && /^\d+$/.test(id));

  const url = isValidId ? `${ITUNES_LOOKUP_URL}?id=${id}` : null;

  const { data, isLoading, error } = useFetch<iTunesLookupResponse>(url);

  const track = data?.results?.[0] ?? null;

  const isNotFound = !isValidId || (!isLoading && (Boolean(error) || !track));

  return {
    track,
    isLoading,
    error,
    isNotFound,
  };
}

export default useTrackDetail;
