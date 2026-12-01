
import { useParams } from "react-router-dom";
import { FormularioUsuario } from "../components/FormularioUsuario";

export function EditarUsuario() {
    const { id } = useParams();

    if (!id) {
        return <p>No se ha indicado ningún usuario.</p>;
    }

    return <FormularioUsuario id={id} />;
}
