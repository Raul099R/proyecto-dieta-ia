import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ correo: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const login = async () => {
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (error) {
      alert("Error al iniciar sesión");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="text-center mb-3">Iniciar Sesión</h4>

              <input
                className="form-control mb-3"
                name="correo"
                placeholder="Email"
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="password"
                type="password"
                placeholder="Contraseña"
                onChange={handleChange}
              />

              <button className="btn btn-primary w-100" onClick={login}>
                Entrar
              </button>
              <p className="text-center mt-3">
  ¿No tienes cuenta?{" "}
  <a href="/registro">Regístrate</a>
</p>


            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
