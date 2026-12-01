export async function eliminarPersonaje(id: string, token: string) {
    const response = await fetch(`/api/StarWars/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.ok;
}