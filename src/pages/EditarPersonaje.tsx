import { useParams } from "react-router-dom";
import { FormularioPersonaje } from "../components/FormularioPersonaje";

export function EditarPersonaje() {
    const { id } = useParams();

    if (!id) {
        return <p>No se ha indicado ningún personaje.</p>;
    }

    return <FormularioPersonaje id={id} />;
}