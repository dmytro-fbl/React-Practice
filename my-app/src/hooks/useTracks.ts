import { useState, useEffect } from "react";
import type { Track } from "../types/track";

export function useTracks() {
    const [tracks, setTracks] = useState<Track[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchTracks(){
            try{
                setIsLoading(true);
                setError(null);

                const responce = await fetch("https://itunes.apple.com/search?term=rock&entity=song&limit=15");

                if(!responce.ok){
                    throw new Error("Виникла помилка, спробуйте ще раз");
                }

                const data = await responce.json();

                setTracks(data.results || []);
            }catch(err: unknown){
                setError(err instanceof Error ? err.message : "Невідома помилка");
            }finally {
                setIsLoading(false);
            }
        }

        fetchTracks();
        
    }, [])

    return {
        tracks, isLoading, error
    };
}