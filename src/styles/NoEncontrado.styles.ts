
import styled from "@emotion/styled";

export const Contenedor404 = styled.div`
    min-height: 65vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 30px;
`;

export const Codigo404 = styled.h1`
    color: ${(props) => props.theme.colores.principal};
    font-size: 100px;
    margin: 0;
`;

export const Titulo404 = styled.h2`
    color: ${(props) => props.theme.colores.texto};
    font-size: 28px;
`;

export const Texto404 = styled.p`
    color: ${(props) => props.theme.colores.textoSecundario};
`;

export const Boton404 = styled.button`
    margin-top: 20px;
    padding: 12px 25px;
    background: ${(props) => props.theme.colores.principal};
    color: black;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
`;
