
import styled from "@emotion/styled";

export const ContenedorUsuario = styled.div`
    display: flex;
    align-items: center;
    gap: 12px;
`;

export const BotonPerfil = styled.button`
    display: flex;
    align-items: center;
    gap: 10px;
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 4px;

    &:hover span {
        color: ${(props) => props.theme.colores.principal};
    }
`;

export const AvatarUsuario = styled.img`
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 2px solid ${(props) => props.theme.colores.principal};
    object-fit: cover;
`;

export const NombreUsuario = styled.span`
    color: ${(props) => props.theme.colores.texto};
    font-weight: bold;
`;

export const BotonCerrar = styled.button`
    background: transparent;
    border: 1px solid ${(props) => props.theme.colores.principal};
    color: ${(props) => props.theme.colores.principal};
    padding: 8px 12px;
    border-radius: 6px;
    cursor: pointer;

    &:hover {
        background: ${(props) => props.theme.colores.principal};
        color: black;
    }
`;
