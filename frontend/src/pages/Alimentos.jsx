import { useEffect, useState } from "react";
import api from "../services/api";

export default function Alimentos() {
  const [alimentos, setAlimentos] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    tipo: "",
    cantidad: ""
  });

  const cargarAlimentos = async () => {
    try {
      const res = await api.get("/alimentos");
      setAlimentos(res.data);
    } catch (error) {
      console.error(error);
      alert("Error cargando alimentos");
    }
  };

  useEffect(() => {
    cargarAlimentos();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const guardar = async () => {
    if (!form.nombre || !form.tipo || !form.cantidad) {
      return alert("Completa todos los campos");
    }

    try {
      await api.post("/alimentos", form);
      setForm({ nombre: "", tipo: "", cantidad: "" });
      cargarAlimentos();
    } catch (error) {
      alert("Error guardando alimento");
    }
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Eliminar alimento?")) return;

    try {
      await api.delete(`/alimentos/${id}`);
      cargarAlimentos();
    } catch (error) {
      alert("Error eliminando alimento");
    }
  };

  return (
    <div className="container mt-4">

      <div className="row">

        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body">
              <h5 className="mb-3 text-center">Agregar alimento</h5>

              <input
                className="form-control mb-2"
                name="nombre"
                placeholder="Nombre alimento"
                value={form.nombre}
                onChange={handleChange}
              />

              <select
                className="form-select mb-2"
                name="tipo"
                value={form.tipo}
                onChange={handleChange}
              >
                <option value="">Tipo</option>
                <option value="Proteína">Proteína</option>
                <option value="Carbohidrato">Carbohidrato</option>
                <option value="Grasa">Grasa</option>
                <option value="Verdura">Verdura</option>
                <option value="Fruta">Fruta</option>
              </select>

              <input
                className="form-control mb-3"
                type="number"
                name="cantidad"
                placeholder="Cantidad (g)"
                value={form.cantidad}
                onChange={handleChange}
              />

              <button className="btn btn-primary w-100" onClick={guardar}>
                Guardar alimento
              </button>

            </div>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card shadow">
            <div className="card-body">
              <h5 className="mb-3 text-center">Mis alimentos</h5>

              {alimentos.length === 0 ? (
                <p className="text-center">No tienes alimentos registrados</p>
              ) : (
                <table className="table table-bordered table-striped">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Tipo</th>
                      <th>Cantidad</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {alimentos.map(a => (
                      <tr key={a._id}>
                        <td>{a.nombre}</td>
                        <td>{a.tipo}</td>
                        <td>{a.cantidad} g</td>
                        <td>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => eliminar(a._id)}
                          >
                            X
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
