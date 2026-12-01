
import { Routes, Route, Navigate } from "react-router-dom";

import { Inicio } from "./pages/Inicio";
import { Personajes } from "./pages/Personajes";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Perfil } from "./pages/Perfil";
import { CrearPersonaje } from "./pages/CrearPersonaje";
import { EditarPersonaje } from "./pages/EditarPersonaje";
import { Usuarios } from "./pages/Usuarios";
import { CrearUsuario } from "./pages/CrearUsuario";
import { EditarUsuario } from "./pages/EditarUsuario";
import { NoEncontrado } from "./pages/NoEncontrado";

import { Layout } from "./components/Layout";
import { PrivateRoute } from "./components/PrivateRoute";
import { AdminRoute } from "./components/AdminRoute";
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
                        <Route path="/perfil" element={<Perfil />} />

                        <Route
                            path="/personajes"
                            element={<Personajes />}
                        />

                        <Route element={<AdminRoute />}>
                            <Route
                                path="/personajes/nuevo"
                                element={<CrearPersonaje />}
                            />

                            <Route
                                path="/personajes/editar/:id"
                                element={<EditarPersonaje />}
                            />

                            <Route
                                path="/usuarios"
                                element={<Usuarios />}
                            />

                            <Route
                                path="/usuarios/nuevo"
                                element={<CrearUsuario />}
                            />

                            <Route
                                path="/usuarios/editar/:id"
                                element={<EditarUsuario />}
                            />
                        </Route>

                        <Route path="*" element={<NoEncontrado />} />
                        
                    </Route>
                </Route>

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </AuthProvider>
    );
}

export default App;
