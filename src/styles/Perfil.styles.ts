
import styled from "@emotion/styled";

export const ContenedorPerfil = styled.div`
    width: 90%;
    max-width: 650px;
    margin: 60px auto;
`;

export const TarjetaPerfil = styled.div`
    background-color: ${(props) => props.theme.colores.fondoTarjeta};
    border: 2px solid ${(props) => props.theme.colores.principal};
    border-radius: 15px;
    padding: 35px;
    text-align: center;
    box-shadow: 0 0 20px rgba(255, 232, 31, 0.15);
`;

export const AvatarPerfil = styled.img`
    width: 110px;
    height: 110px;
    border-radius: 50%;
    border: 3px solid ${(props) => props.theme.colores.principal};
    object-fit: cover;
    margin-bottom: 15px;
`;

export const TituloPerfil = styled.h1`
    color: ${(props) => props.theme.colores.principal};
    margin-bottom: 8px;
    font-size: 30px;
`;

export const SubtituloPerfil = styled.p`
    color: ${(props) => props.theme.colores.textoSecundario};
    margin-bottom: 30px;
`;

export const DatosPerfil = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
    text-align: left;
`;

export const DatoPerfil = styled.div`
    padding: 15px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 8px;

    strong {
        display: block;
        color: ${(props) => props.theme.colores.principal};
        margin-bottom: 6px;
    }

    span {
        color: ${(props) => props.theme.colores.texto};
        overflow-wrap: anywhere;
    }
`;

export const BotonVolver = styled.button`
    margin-top: 25px;
    padding: 12px 25px;
    background: ${(props) => props.theme.colores.principal};
    color: black;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;

    &:hover {
        background: #e6d01b;
    }
`;
