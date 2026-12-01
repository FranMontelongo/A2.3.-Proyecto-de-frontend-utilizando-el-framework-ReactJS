
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePersonajes } from "../hooks/usePersonajes";
import { useBuscarPersonajes } from "../hooks/useBuscarPersonajes";
import { useAuth } from "../context/AuthContext";
import { eliminarPersonaje } from "../services/eliminarPersonaje";

import {
    ContenedorPersonajes,
    Buscador,
    TituloPersonajes,
    CampoBusqueda,
    ContadorPersonajes,
    MensajePersonajes,
    GridPersonajes,
    TarjetaPersonaje,
    BotonesPersonaje
} from "../styles/Personajes.styles";

export function Personajes() {
    const { personajes, cargando, error } = usePersonajes();
    const { usuario, token } = useAuth();
    const navigate = useNavigate();

    const [busqueda, setBusqueda] = useState("");
    const [personajesEliminados, setPersonajesEliminados] = useState<string[]>([]);

    const {
        personajes: resultadosBusqueda,
        cargando: buscando,
        error: errorBusqueda
    } = useBuscarPersonajes(busqueda);

    const buscandoPersonajes = busqueda.trim() !== "";

    const personajesMostrar = buscandoPersonajes
        ? resultadosBusqueda
        : personajes;

    const personajesFiltrados = personajesMostrar.filter(
        (personaje) => !personajesEliminados.includes(personaje._id)
    );

    async function handleEliminar(id: string) {
        const confirmar = window.confirm("¿Quieres eliminar este personaje?");

        if (confirmar) {
            const eliminado = await eliminarPersonaje(id, token);

            if (eliminado) {
                setPersonajesEliminados([
                    ...personajesEliminados,
                    id
                ]);
            } else {
                alert("Error al eliminar el personaje");
            }
        }
    }

    if (cargando) {
        return <MensajePersonajes>Cargando personajes...</MensajePersonajes>;
    }

    if (error) {
        return <MensajePersonajes>Error: {error}</MensajePersonajes>;
    }

    return (
        <ContenedorPersonajes>
            <Buscador>
                <TituloPersonajes>
                    Personajes de Star Wars
                </TituloPersonajes>

                <CampoBusqueda
                    type="text"
                    placeholder="Buscar personaje..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />

                <ContadorPersonajes>
                    Mostrando {personajesFiltrados.length} de {personajes.length} personajes
                </ContadorPersonajes>
            </Buscador>

            {buscando && (
                <MensajePersonajes>Buscando personajes...</MensajePersonajes>
            )}

            {errorBusqueda && (
                <MensajePersonajes>{errorBusqueda}</MensajePersonajes>
            )}

            {!buscando && !errorBusqueda && personajesFiltrados.length === 0 && (
                <MensajePersonajes>
                    {buscandoPersonajes
                        ? "No se han encontrado personajes."
                        : "No hay personajes registrados."}
                </MensajePersonajes>
            )}

            <GridPersonajes>
                {personajesFiltrados.map((personaje) => (
                    <TarjetaPersonaje key={personaje._id}>
                        <h2>{personaje.nombre}</h2>

                        <p>Especie: {personaje.especie}</p>
                        <p>Afiliación: {personaje.afiliacion}</p>
                        <p>Rol: {personaje.rol}</p>

                        {usuario?.rol === "admin" && (
                            <BotonesPersonaje>
                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate(`/personajes/editar/${personaje._id}`)
                                    }
                                >
                                    Editar
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleEliminar(personaje._id)}
                                >
                                    Eliminar
                                </button>
                            </BotonesPersonaje>
                        )}
                    </TarjetaPersonaje>
                ))}
            </GridPersonajes>
        </ContenedorPersonajes>
    );
}
