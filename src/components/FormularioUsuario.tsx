
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AuthForm } from "./AuthForm";
import { GrupoFormulario } from "../styles/AuthForm.styles";import { useAuth } from "../context/AuthContext";

interface FormularioUsuarioProps {
    id?: string;
}

export function FormularioUsuario({ id }: FormularioUsuarioProps) {
    const { token } = useAuth();
    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [nombreUsuario, setNombreUsuario] = useState("");
    const [email, setEmail] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [rol, setRol] = useState("usuario");
    const [cargando, setCargando] = useState(!!id);

    useEffect(() => {
        if (!id) return;

        async function cargarUsuario() {
            try {
                const response = await fetch(`/api/usuarios/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const datos = await response.json();

                if (!response.ok) {
                    throw new Error(
                        datos.error?.mensaje || "Error al cargar el usuario"
                    );
                }

                const usuario = datos.usuario || datos;

                setNombre(usuario.Nombre);
                setNombreUsuario(usuario.Nombre_Usuario);
                setEmail(usuario.Email);
                setRol(usuario.rol);

            } catch (error) {
                console.error(error);
                alert("No se pudo cargar el usuario");
                navigate("/usuarios");
            } finally {
                setCargando(false);
            }
        }

        cargarUsuario();
    }, [id, token, navigate]);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            const response = await fetch(
                id ? `/api/usuarios/${id}` : "/api/usuarios",
                {
                    method: id ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        Nombre: nombre,
                        Nombre_Usuario: nombreUsuario,
                        Email: email,
                        ...(contrasena
                            ? { Contrasena: contrasena }
                            : {}),
                        rol,
                        ...(id ? {} : { activo: true })
                    })
                }
            );

            const datos = await response.json();

            if (!response.ok) {
                throw new Error(
                    datos.error?.mensaje || "Error al guardar el usuario"
                );
            }

            alert(
                id
                    ? "Usuario actualizado correctamente"
                    : "Usuario creado correctamente"
            );

            navigate("/usuarios");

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
        return <p>Cargando usuario...</p>;
    }

    return (
        <AuthForm
            titulo={id ? "Editar usuario" : "Crear usuario"}
            textoBoton={id ? "Guardar cambios" : "Crear usuario"}
            onSubmit={handleSubmit}
        >
            <GrupoFormulario>
                <label htmlFor="nombre">Nombre completo</label>
                <input
                    id="nombre"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />
            </GrupoFormulario>

            <GrupoFormulario>
                <label htmlFor="nombreUsuario">Nombre de usuario</label>
                <input
                    id="nombreUsuario"
                    type="text"
                    value={nombreUsuario}
                    onChange={(e) => setNombreUsuario(e.target.value)}
                    required
                />
            </GrupoFormulario>

            <GrupoFormulario>
                <label htmlFor="email">Correo electrónico</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </GrupoFormulario>

            <GrupoFormulario>
                <label htmlFor="contrasena">
                    {id
                        ? "Nueva contraseña (opcional)"
                        : "Contraseña"}
                </label>

                <input
                    id="contrasena"
                    type="password"
                    value={contrasena}
                    onChange={(e) => setContrasena(e.target.value)}
                    minLength={8}
                    required={!id}
                />
            </GrupoFormulario>

            <GrupoFormulario>
                <label htmlFor="rol">Rol del usuario</label>

                <select
                    id="rol"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                >
                    <option value="usuario">Usuario</option>
                    <option value="admin">Administrador</option>
                </select>
            </GrupoFormulario>
        </AuthForm>
    );
}
