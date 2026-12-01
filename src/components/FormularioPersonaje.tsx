import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AuthForm } from "./AuthForm";
import { GrupoFormulario } from "../styles/AuthForm.styles";import { useAuth } from "../context/AuthContext";

interface FormularioPersonajeProps {
    id?: string;
}

export function FormularioPersonaje({ id }: FormularioPersonajeProps) {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [especie, setEspecie] = useState("");
    const [afiliacion, setAfiliacion] = useState("");
    const [rol, setRol] = useState("");
    const [cargando, setCargando] = useState(!!id);

    useEffect(() => {
        if (!id) return;

        async function cargarPersonaje() {
            try {
                const response = await fetch(`/api/StarWars/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const datos = await response.json();

                if (!response.ok) {
                    throw new Error(
                        datos.error?.mensaje || "Error al cargar el personaje"
                    );
                }

                const personaje = datos.personaje || datos;

                setNombre(personaje.nombre);
                setEspecie(personaje.especie);
                setAfiliacion(personaje.afiliacion);
                setRol(personaje.rol);

            } catch (error) {
                console.error(error);
                alert("No se pudo cargar el personaje");
                navigate("/personajes");
            } finally {
                setCargando(false);
            }
        }

        cargarPersonaje();
    }, [id, token, navigate]);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            const response = await fetch(
                id ? `/api/StarWars/${id}` : "/api/StarWars",
                {
                    method: id ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        nombre,
                        especie,
                        afiliacion,
                        rol
                    })
                }
            );

            const datos = await response.json();

            if (!response.ok) {
                throw new Error(
                    datos.error?.mensaje || "Error al guardar el personaje"
                );
            }

            alert(
                id
                    ? "Personaje actualizado correctamente"
                    : "Personaje creado correctamente"
            );

            navigate("/personajes");

        } catch (error) {
            console.error("Error:", error);

            alert(
                error instanceof Error
                    ? error.message
                    : "Error inesperado"
            );
        }
    }

    if (cargando) {
        return <p>Cargando personaje...</p>;
    }

    return (
        <AuthForm
            titulo={id ? "Editar personaje" : "Crear personaje"}
            textoBoton={id ? "Guardar cambios" : "Crear personaje"}
            onSubmit={handleSubmit}
        >
            <GrupoFormulario>
                <label htmlFor="nombre">Nombre</label>
                <input
                    id="nombre"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />
            </GrupoFormulario>

            <GrupoFormulario>
                <label htmlFor="especie">Especie</label>
                <input
                    id="especie"
                    type="text"
                    value={especie}
                    onChange={(e) => setEspecie(e.target.value)}
                    required
                />
            </GrupoFormulario>

            <GrupoFormulario>
                <label htmlFor="afiliacion">Afiliación</label>
                <input
                    id="afiliacion"
                    type="text"
                    value={afiliacion}
                    onChange={(e) => setAfiliacion(e.target.value)}
                    required
                />
            </GrupoFormulario>

            <GrupoFormulario>
                <label htmlFor="rol">Rol</label>
                <input
                    id="rol"
                    type="text"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                    required
                />
            </GrupoFormulario>
        </AuthForm>
    );
}
