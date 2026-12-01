import { useEffect, useState } from "react";
import type { Personaje } from "../types/Personaje";

export function useBuscarPersonajes(busqueda: string) {
    const [personajes, setPersonajes] = useState<Personaje[]>([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!busqueda.trim()) {
            setPersonajes([]);
            setError("");
            setCargando(false);
            return;
        }

        const controlador = new AbortController();

        const temporizador = setTimeout(async () => {
            try {
                setCargando(true);
                setError("");

                const response = await fetch(
                    `/api/StarWars?q=${encodeURIComponent(busqueda)}`,
                    {
                        signal: controlador.signal
                    }
                );

                if (!response.ok) {
                    throw new Error("Error al buscar personajes");
                }

                const datos = await response.json();

                setPersonajes(datos);

            } catch (error) {
                if (
                    error instanceof Error &&
                    error.name !== "AbortError"
                ) {
                    setError("No se pudieron buscar los personajes");
                }
            } finally {
                if (!controlador.signal.aborted) {
                    setCargando(false);
                }
            }
        }, 400);

        return () => {
            clearTimeout(temporizador);
            controlador.abort();
        };
    }, [busqueda]);

    return { personajes, cargando, error };
}
