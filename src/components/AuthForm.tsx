import type { ReactNode, FormEvent } from "react";

import {
    ContenedorLogin,
    TarjetaLogin,
    TituloAuth,
    BotonLogin
} from "../styles/AuthForm.styles";

interface AuthFormProps {
    titulo: string;
    textoBoton: string;
    onSubmit: (e: FormEvent<HTMLFormElement>) => void;
    children: ReactNode;
}

export function AuthForm({
    titulo,
    textoBoton,
    onSubmit,
    children
}: AuthFormProps) {
    return (
        <ContenedorLogin>
            <TarjetaLogin>
                <form onSubmit={onSubmit}>
                    <TituloAuth>{titulo}</TituloAuth>

                    {children}

                    <BotonLogin type="submit">
                        {textoBoton}
                    </BotonLogin>
                </form>
            </TarjetaLogin>
        </ContenedorLogin>
    );
}
