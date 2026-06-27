import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./paginas/Home";
import Login from "./paginas/login";
import AdminPanel from "./paginas/AdminPanel";
import Usuarios from "./paginas/Usuarios";
import Cliente from "./paginas/Cliente";
import MisDatos from "./paginas/MisDatos";
import MenuCliente from "./paginas/MenuCliente";
import Productos from "./paginas/Productos";
import Categorias from "./paginas/Categorias";
import AdminRoute from "./componentes/AdminRoute";
import ClienteRoute from "./componentes/ClienteRoute";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
        <Route path="/usuarios" element={<AdminRoute><Usuarios /></AdminRoute>} />
        <Route path="/cliente" element={<ClienteRoute><Cliente /></ClienteRoute>} />
        <Route path="/misdatos" element={<ClienteRoute><MisDatos /></ClienteRoute>} />
        <Route path="/menucliente" element={<ClienteRoute><MenuCliente /></ClienteRoute>} />
        <Route path="/productos" element={<AdminRoute><Productos /></AdminRoute>} />
        <Route path="/categorias" element={<AdminRoute><Categorias /></AdminRoute>} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;