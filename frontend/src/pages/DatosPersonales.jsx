import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";


export default function DatosPersonales() {
    const navigate = useNavigate();
  const [form, setForm] = useState({
    peso: "",
    edad: "",
    altura: ""
  });

  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const res = await api.get("/datos-personales");
      if (res.data) setForm(res.data);
    } catch (error) {
      console.log("Sin datos previos");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardar = async () => {
  try {
    await api.post("/datos-personales", form);
    setMensaje("Datos guardados correctamente");

    setTimeout(() => {
      navigate("/dashboard");
    }, 800);

  } catch (error) {
    setMensaje("Error al guardar datos");
  }
};

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="mb-3 text-center">Datos Personales</h4>

              {mensaje && (
                <div className="alert alert-info text-center">
                  {mensaje}
                </div>
              )}

              <input
                className="form-control mb-3"
                name="peso"
                placeholder="Peso (kg)"
                value={form.peso}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="edad"
                placeholder="Edad"
                value={form.edad}
                onChange={handleChange}
              />

              <input
                className="form-control mb-3"
                name="altura"
                placeholder="Altura (cm)"
                value={form.altura}
                onChange={handleChange}
              />

              <button className="btn btn-primary w-100" onClick={guardar}>
                Guardar
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
