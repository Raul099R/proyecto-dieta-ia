import { useState } from "react";
import api from "../services/api";

export default function Ejercicios() {
  const [rutina, setRutina] = useState("");
  const [cargando, setCargando] = useState(false);

  const generarRutina = async () => {
    try {
      setCargando(true);
      const res = await api.post("/ia/ejercicios");
      setRutina(res.data.resultado || res.data);
    } catch (error) {
      alert("Error generando rutina");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Rutina Personalizada</h3>

      <button
        className="btn btn-warning mb-3"
        onClick={generarRutina}
        disabled={cargando}
      >
        {cargando ? "Generando..." : "Generar Rutina"}
      </button>

      {rutina && (
        <div className="card shadow">
          <div className="card-body">
            <pre style={{ whiteSpace: "pre-wrap" }}>{rutina}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
