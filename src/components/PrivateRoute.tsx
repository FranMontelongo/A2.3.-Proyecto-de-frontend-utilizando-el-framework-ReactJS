
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export function PrivateRoute() {
    const { usuario, comprobando } = useAuth();

    if (comprobando) {
        return <p>Comprobando sesión...</p>;
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
