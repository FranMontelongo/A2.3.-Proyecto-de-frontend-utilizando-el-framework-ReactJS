
import styled from "@emotion/styled";
import { Link } from "react-router-dom";

export const ContenedorLogin = styled.div`
    min-height: 65vh;
    display: flex;
    justify-content: center;
    align-items: center;
`;

export const TarjetaLogin = styled.div`
    width: 100%;
    max-width: 420px;
    padding: 35px;
    background-color: ${(props) => props.theme.colores.fondoTarjeta};
    border: 2px solid ${(props) => props.theme.colores.principal};
    border-radius: 15px;
    box-shadow: 0 0 20px rgba(255, 232, 31, 0.15);
`;

export const TituloAuth = styled.h1`
    color: ${(props) => props.theme.colores.principal};
    text-align: center;
    margin-bottom: 30px;
`;

export const BotonLogin = styled.button`
    width: 100%;
    padding: 12px;
    background-color: ${(props) => props.theme.colores.principal};
    color: black;
    border: none;
    border-radius: 6px;
    font-weight: bold;
    font-size: 16px;
    cursor: pointer;

    &:hover {
        background-color: #e6d01b;
    }
`;

export const GrupoFormulario = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 20px;

    label {
        color: ${(props) => props.theme.colores.texto};
        font-weight: bold;
    }

    input,
    select {
        padding: 12px;
        border: 1px solid #555;
        border-radius: 6px;
        background-color: #101b2b;
        color: white;
        font-size: 15px;
        outline: none;

        &:focus {
            border-color: ${(props) => props.theme.colores.principal};
        }
    }
`;

export const TextoAlternativo = styled.p`
    text-align: center;
    color: ${(props) => props.theme.colores.texto};
    margin-top: 20px;
`;

export const EnlaceAuth = styled(Link)`
    color: ${(props) => props.theme.colores.principal};
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }
`;
