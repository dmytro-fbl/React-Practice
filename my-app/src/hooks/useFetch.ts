import { useState, useEffect } from "react";

export function useFetch<T>(url: string | null) {
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(Boolean(url));
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!url) {
            setIsLoading(false);
            setData(null);
            setError(null);
            return;
        }

        const targetUrl = url;
        const controller = new AbortController();

        async function fetchData() {
            try {
                setIsLoading(true);
                setError(null);

                const response = await fetch(targetUrl, { signal: controller.signal });

                if (!response.ok) {
                    throw new Error("Виникла помилка під час завантаження даних");
                }

                const results = (await response.json()) as T;
                setData(results);
            } catch (err: unknown) {
                if (err instanceof DOMException && err.name === "AbortError") {
                    return;
                }
                setError(err instanceof Error ? err.message : "Невідома помилка");
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        }

        fetchData();

        return () => {
            controller.abort();
        };
    }, [url]);

    return { data, isLoading, error };
}
