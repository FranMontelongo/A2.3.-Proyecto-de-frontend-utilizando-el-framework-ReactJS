
import { useNavigate } from "react-router-dom";
import {
    Contenedor404,
    Codigo404,
    Titulo404,
    Texto404,
    Boton404
} from "../styles/NoEncontrado.styles";

export function NoEncontrado() {
    const navigate = useNavigate();

    return (
        <Contenedor404>
            <Codigo404>404</Codigo404>
            <Titulo404>Página no encontrada</Titulo404>
            <Texto404>
                La página que buscas no existe o ha sido movida.
            </Texto404>

            <Boton404 onClick={() => navigate("/")}>
                Volver al inicio
            </Boton404>
        </Contenedor404>
    );
}
