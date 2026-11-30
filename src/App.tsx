
import { Routes, Route, Navigate } from "react-router-dom";

import { Inicio } from "./pages/Inicio";
import { Personajes } from "./pages/Personajes";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { CrearPersonaje } from "./pages/CrearPersonaje";
import { EditarPersonaje } from "./pages/EditarPersonaje";

import { Layout } from "./components/Layout";
import { PrivateRoute } from "./components/PrivateRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
    return (
        <AuthProvider>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Inicio />} />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route element={<PrivateRoute />}>
                        <Route
                            path="/personajes"
                            element={<Personajes />}
                        />

                        <Route
                            path="/personajes/nuevo"
                            element={<CrearPersonaje />}
                        />

                        <Route
                            path="/personajes/editar/:id"
                            element={<EditarPersonaje />}
                        />
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </AuthProvider>
    );
}

export default App;
