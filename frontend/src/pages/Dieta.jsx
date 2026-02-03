import { useState } from "react";
import api from "../services/api";

export default function Dieta() {
  const [objetivo, setObjetivo] = useState("");
  const [plan, setPlan] = useState("");
  const [cargando, setCargando] = useState(false);

  const generarPlan = async () => {
    if (!objetivo) {
      return alert("Selecciona un objetivo");
    }

    try {
      setCargando(true);

      const res = await api.post("/ia/generar-plan", {
        objetivo
      });

      setPlan(res.data.plan);

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.msg || "Error generando plan IA");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="container mt-4">

      <div className="card shadow">
        <div className="card-body">

          <h4 className="mb-3 text-center">Dieta Inteligente</h4>

          <select
            className="form-select mb-3"
            value={objetivo}
            onChange={(e) => setObjetivo(e.target.value)}
          >
            <option value="">Selecciona tu objetivo</option>
            <option value="bajar peso">Bajar peso</option>
            <option value="aumentar masa muscular">Aumentar masa muscular</option>
            <option value="mantener peso">Mantener peso</option>
          </select>

          <button
            className="btn btn-success w-100 mb-3"
            onClick={generarPlan}
            disabled={cargando}
          >
            {cargando ? "Generando plan..." : "Generar Plan con IA"}
          </button>

          {plan && (
            <div className="alert alert-info">
              <pre style={{ whiteSpace: "pre-wrap" }}>{plan}</pre>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
