export async function eliminarUsuario(id: string, token: string) {
    const response = await fetch(`/api/usuarios/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.ok;
}