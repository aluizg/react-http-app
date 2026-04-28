import { useState, useEffect } from "react";

// Hook personalizado para buscar dados de uma API. Ele recebe a URL da API como argumento e retorna os dados obtidos, bem como qualquer erro que possa ocorrer durante a requisição.
export const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err.message);
            } 
        };

        fetchData();
    }, [url]);

    return { data, error };
}