import { Navigate } from "react-router-dom";

function ClienteRoute({ children }) {

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
        return <Navigate to="/login" />;
    }

    if (usuario.id_rol !== 3) {
        return <Navigate to="/admin" />;
    }

    return children;
}

export default ClienteRoute;