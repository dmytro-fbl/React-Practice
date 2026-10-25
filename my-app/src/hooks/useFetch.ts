import { useState, useEffect } from "react";

export function useFetch<T>(url: string){
    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData(){
            try{
                setIsLoading(true);
                setError(null);

                const response = await fetch(url);

                if(!response.ok)
                    throw new Error("Виникла помилка спробуйте ще раз");

                const results = await response.json();

                setData(results);
                
            }catch(err: unknown){
                setError(err instanceof Error ? err.message : "Невідома помилка");
            }finally{
                setIsLoading(false);
            }
        }

        fetchData();
    }, [url]);

    return({data, isLoading, error});
}