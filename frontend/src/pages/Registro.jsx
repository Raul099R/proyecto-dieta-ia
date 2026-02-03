import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Registro() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const registrar = async () => {
    try {
      await api.post("/auth/registro", form);
      alert("Usuario creado correctamente");
      navigate("/");
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Error al registrar usuario");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="text-center mb-3">Registro</h4>

              <input
                className="form-control mb-3"
                name="nombre"
                placeholder="Nombre"
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="correo"
                placeholder="Correo"
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="password"
                type="password"
                placeholder="Contraseña"
                onChange={handleChange}
              />

              <button className="btn btn-success w-100" onClick={registrar}>
                Crear cuenta
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
