
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { eliminarUsuario } from "../services/eliminarUsuario";
import "../styles/Usuarios.css";

interface Usuario {
    id: string;
    Nombre: string;
    Nombre_Usuario: string;
    Email: string;
    rol: string;
    activo: boolean;
}

export function Usuarios() {
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const { token, usuario } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        async function cargarUsuarios() {
            try {
                const response = await fetch("/api/usuarios", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const datos = await response.json();

                if (!response.ok) {
                    throw new Error("Error al cargar los usuarios");
                }

                setUsuarios(datos.usuarios);

            } catch (error) {
                console.error(error);
                setError("No se pudieron cargar los usuarios");
            } finally {
                setCargando(false);
            }
        }

        if (token) {
            cargarUsuarios();
        }
    }, [token]);

    async function handleEliminar(id: string) {
        const confirmar = window.confirm(
            "¿Quieres eliminar este usuario?"
        );

        if (confirmar) {
            const eliminado = await eliminarUsuario(id, token);

            if (eliminado) {
                setUsuarios(
                    usuarios.filter((usuario) => usuario.id !== id)
                );
            } else {
                alert("Error al eliminar el usuario");
            }
        }
    }

    if (usuario?.rol !== "admin") {
        return <p>No tienes permisos para acceder a esta página.</p>;
    }

    if (cargando) {
        return <p>Cargando usuarios...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="contenedor-usuarios">
            <h1>Usuarios</h1>

            <button
                className="boton-crear-usuario"
                type="button"
                onClick={() => navigate("/usuarios/nuevo")}
            >
                + Crear usuario
            </button>

            {usuarios.length === 0 ? (
                <p>No hay usuarios registrados.</p>
            ) : (
                usuarios.map((usuarioActual) => (
                    <div
                        className="fila-usuario"
                        key={usuarioActual.id}
                    >
                        <div className="datos-usuario">
                            <h3>{usuarioActual.Nombre}</h3>
                            <p>{usuarioActual.Nombre_Usuario}</p>
                            <p>{usuarioActual.Email}</p>
                            <p>Rol: {usuarioActual.rol}</p>
                        </div>

                        <div className="botones-usuario">
                            <button
                                type="button"
                                onClick={() =>
                                    navigate(
                                        `/usuarios/editar/${usuarioActual.id}`
                                    )
                                }
                            >
                                Editar
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    handleEliminar(usuarioActual.id)
                                }
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
