
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
    ContenedorPerfil,
    TarjetaPerfil,
    AvatarPerfil,
    TituloPerfil,
    SubtituloPerfil,
    DatosPerfil,
    DatoPerfil,
    BotonVolver
} from "../styles/Perfil.styles";

export function Perfil() {
    const { usuario } = useAuth();
    const navigate = useNavigate();

    if (!usuario) return null;

    return (
        <ContenedorPerfil>
            <TarjetaPerfil>
                <AvatarPerfil
                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    alt="Foto de perfil"
                />

                <TituloPerfil>
                    {usuario.username}
                </TituloPerfil>

                <SubtituloPerfil>
                    Perfil de usuario
                </SubtituloPerfil>

                <DatosPerfil>
                    <DatoPerfil>
                        <strong>Nombre de usuario</strong>
                        <span>{usuario.username}</span>
                    </DatoPerfil>

                    <DatoPerfil>
                        <strong>Correo electrónico</strong>
                        <span>{usuario.email}</span>
                    </DatoPerfil>

                    <DatoPerfil>
                        <strong>Rol</strong>
                        <span>
                            {usuario.rol === "admin"
                                ? "Administrador"
                                : "Usuario"}
                        </span>
                    </DatoPerfil>

                    <DatoPerfil>
                        <strong>ID de usuario</strong>
                        <span>{usuario.id}</span>
                    </DatoPerfil>
                </DatosPerfil>

                <BotonVolver onClick={() => navigate("/")}>
                    Volver al inicio
                </BotonVolver>
            </TarjetaPerfil>
        </ContenedorPerfil>
    );
}
