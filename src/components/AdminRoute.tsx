
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function AdminRoute() {
    const { usuario, comprobando } = useAuth();

    if (comprobando) {
        return <p>Comprobando permisos...</p>;
    }

    if (!usuario || usuario.rol !== "admin") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}
