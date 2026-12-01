
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

import {
    ContenedorUsuario,
    AvatarUsuario,
    NombreUsuario,
    BotonCerrar
} from "../styles/UserPanel.styles";

export function UserPanel() {
    const { usuario, cerrarSesion, token } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                cerrarSesion();
                navigate("/");
            } else {
                console.error("El servidor no pudo cerrar la sesión");
            }
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
        }
    }

    if (!usuario) return null;

    return (
        <ContenedorUsuario>
            <Link
                to="/perfil"
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    textDecoration: "none",
                    cursor: "pointer"
                }}
            >
                <AvatarUsuario
                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    alt="Foto de perfil"
                />

                <NombreUsuario>
                    {usuario.username}
                </NombreUsuario>
            </Link>

            <BotonCerrar onClick={handleLogout}>
                Cerrar sesión
            </BotonCerrar>
        </ContenedorUsuario>
    );
}
