import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Dashboard from "./pages/Dashboard";
import DatosPersonales from "./pages/DatosPersonales";
import Dieta from "./pages/Dieta";
import Ejercicios from "./pages/Ejercicios";
import ProtectedRoute from "./components/ProtectedRoute";
import Alimentos from "./pages/Alimentos";


function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/registro" element={<Registro />} />

  <Route path="/dashboard" element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } />

  <Route path="/datos-personales" element={
    <ProtectedRoute>
      <DatosPersonales />
    </ProtectedRoute>
  } />

  <Route path="/dieta" element={
    <ProtectedRoute>
      <Dieta />
    </ProtectedRoute>
  } />

  <Route path="/ejercicios" element={
    <ProtectedRoute>
      <Ejercicios />
    </ProtectedRoute>
  } />
  <Route path="/alimentos" element={
  <ProtectedRoute>
    <Alimentos />
  </ProtectedRoute>
} />

</Routes>

    </BrowserRouter>
  );
}

export default App;
