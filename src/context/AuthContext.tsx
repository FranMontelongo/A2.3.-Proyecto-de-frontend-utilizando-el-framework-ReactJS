
import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { UsuarioAuth } from "../types/Auth";

interface AuthContextType {
    usuario: UsuarioAuth | null;
    token: string | null;
    comprobando: boolean;
    iniciarSesion: (usuario: UsuarioAuth, token: string) => void;
    cerrarSesion: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [usuario, setUsuario] = useState<UsuarioAuth | null>(() => {
        const usuarioGuardado = localStorage.getItem("usuario");

        if (!usuarioGuardado) return null;

        try {
            return JSON.parse(usuarioGuardado) as UsuarioAuth;
        } catch {
            localStorage.removeItem("usuario");
            return null;
        }
    });

    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem("token")
    );

    const [comprobando, setComprobando] = useState(true);

    // Comprobar si el token sigue siendo válido
    useEffect(() => {
        async function comprobarSesion() {
            if (!token) {
                setUsuario(null);
                setComprobando(false);
                return;
            }

            try {
                const response = await fetch("/api/auth/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error("Sesión no válida");
                }

                const datos = await response.json();

                setUsuario(datos.usuario);
                localStorage.setItem(
                    "usuario",
                    JSON.stringify(datos.usuario)
                );

            } catch {
                localStorage.removeItem("usuario");
                localStorage.removeItem("token");
                setUsuario(null);
                setToken(null);
            } finally {
                setComprobando(false);
            }
        }

        comprobarSesion();
    }, [token]);

    function iniciarSesion(usuario: UsuarioAuth, token: string) {
        localStorage.setItem("usuario", JSON.stringify(usuario));
        localStorage.setItem("token", token);

        setUsuario(usuario);
        setToken(token);
    }

    function cerrarSesion() {
        localStorage.removeItem("usuario");
        localStorage.removeItem("token");

        setUsuario(null);
        setToken(null);
    }

    return (
        <AuthContext.Provider
            value={{
                usuario,
                token,
                comprobando,
                iniciarSesion,
                cerrarSesion
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const Auth = useContext(AuthContext);

    if (Auth === null) {
        throw new Error("useAuth debe utilizarse dentro de AuthProvider");
    }

    return Auth;
}
