export interface Tema {
    colores: {
        fondo: string;
        fondoTarjeta: string;
        principal: string;
        texto: string;
        textoSecundario: string;
        peligro: string;
    };
}

export const tema: Tema = {
    colores: {
        fondo: "#071426",
        fondoTarjeta: "rgba(0, 0, 0, 0.85)",
        principal: "#ffe81f",
        texto: "#ffffff",
        textoSecundario: "#aab4c3",
        peligro: "#d32f2f"
    }
};
