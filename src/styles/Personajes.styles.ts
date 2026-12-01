
import styled from "@emotion/styled";

export const ContenedorPersonajes = styled.div`
    width: 90%;
    max-width: 1250px;
    margin: 0 auto;
`;

export const Buscador = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 18px;
    margin: 45px auto 35px;
    padding: 20px;
`;

export const TituloPersonajes = styled.h1`
    color: ${(props) => props.theme.colores.principal};
    font-size: 38px;
    font-weight: 800;
    margin: 0 0 5px;
    text-transform: uppercase;
    letter-spacing: 2px;
    text-shadow: 0 0 12px rgba(255, 232, 31, 0.25);

    @media (max-width: 600px) {
        font-size: 28px;
    }
`;

export const CampoBusqueda = styled.input`
    width: 90%;
    max-width: 450px;
    padding: 14px 18px;
    border: 2px solid ${(props) => props.theme.colores.principal};
    border-radius: 30px;
    background-color: rgba(10, 20, 35, 0.9);
    color: white;
    font-size: 16px;
    outline: none;

    &::placeholder {
        color: ${(props) => props.theme.colores.textoSecundario};
    }

    &:focus {
        border-color: white;
        box-shadow: 0 0 15px rgba(255, 232, 31, 0.4);
    }
`;

export const ContadorPersonajes = styled.p`
    color: ${(props) => props.theme.colores.principal};
    font-size: 14px;
    font-weight: bold;
    background: rgba(255, 232, 31, 0.1);
    border: 1px solid rgba(255, 232, 31, 0.4);
    border-radius: 20px;
    padding: 8px 18px;
    margin: 0;
`;

export const MensajePersonajes = styled.p`
    color: ${(props) => props.theme.colores.texto};
    text-align: center;
    margin: 20px;
`;

export const GridPersonajes = styled.div`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px;
    width: 100%;
    margin: 40px auto;
    padding: 0 25px;

    @media (max-width: 768px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    @media (max-width: 480px) {
        grid-template-columns: 1fr;
    }
`;

export const TarjetaPersonaje = styled.div`
    background-color: ${(props) => props.theme.colores.fondoTarjeta};
    color: ${(props) => props.theme.colores.texto};
    padding: 20px;
    border: 2px solid ${(props) => props.theme.colores.principal};
    border-radius: 10px;
    text-align: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease;

    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 0 15px rgba(255, 232, 31, 0.25);
    }

    h2 {
        color: ${(props) => props.theme.colores.principal};
        margin-bottom: 12px;
        font-size: 21px;
    }

    p {
        margin: 6px 0;
        font-size: 15px;
    }
`;

export const BotonesPersonaje = styled.div`
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 15px;

    button {
        padding: 9px 20px;
        border: 2px solid transparent;
        border-radius: 7px;
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    button:first-of-type {
        background-color: ${(props) => props.theme.colores.principal};
        color: black;
        border-color: ${(props) => props.theme.colores.principal};

        &:hover {
            background-color: transparent;
            color: ${(props) => props.theme.colores.principal};
            box-shadow: 0 0 12px rgba(255, 232, 31, 0.4);
            transform: translateY(-2px);
        }
    }

    button:last-of-type {
        background-color: ${(props) => props.theme.colores.peligro};
        color: white;
        border-color: ${(props) => props.theme.colores.peligro};

        &:hover {
            background-color: transparent;
            color: #ff4545;
            box-shadow: 0 0 12px rgba(211, 47, 47, 0.4);
            transform: translateY(-2px);
        }
    }
`;
