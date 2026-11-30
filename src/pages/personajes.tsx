
import { useNavigate } from "react-router-dom";
import { usePersonajes } from "../hooks/usePersonajes";
import { useAuth } from "../context/AuthContext";

export function Personajes() {
    const { personajes, cargando, error } = usePersonajes();
    const { usuario } = useAuth();
    const navigate = useNavigate();

    if (cargando) {
        return <p>Cargando personajes...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className="grid-personajes">
            {personajes.map((personaje) => (
                <div
                    key={personaje._id}
                    className="tarjeta-personaje"
                >
                    <h2>{personaje.nombre}</h2>

                    <p>Especie: {personaje.especie}</p>
                    <p>Afiliación: {personaje.afiliacion}</p>
                    <p>Rol: {personaje.rol}</p>

                    {usuario?.rol === "admin" && (
                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/personajes/editar/${personaje._id}`)
                            }
                        >
                            Editar
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}
