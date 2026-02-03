import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Panel Principal</h2>
        <button className="btn btn-danger" onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </div>

      <div className="row">

        <div className="col-md-4">
          <div className="card shadow mb-3">
            <div className="card-body text-center">
              <h5>Datos Personales</h5>
              <p>Actualiza tu información corporal</p>
              <Link to="/datos-personales" className="btn btn-primary w-100">
                Ir
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow mb-3">
            <div className="card-body text-center">
              <h5>Mis Alimentos</h5>
              <p>Registra los alimentos disponibles</p>
              <Link to="/alimentos" className="btn btn-warning w-100">
                Gestionar
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow mb-3">
            <div className="card-body text-center">
              <h5>Dieta Inteligente</h5>
              <p>Generar plan con IA</p>
              <Link to="/dieta" className="btn btn-success w-100">
                Generar
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow mb-3">
            <div className="card-body text-center">
              <h5>Ejercicios</h5>
              <p>Rutina personalizada</p>
              <Link to="/ejercicios" className="btn btn-info w-100">
                Ver rutina
              </Link>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
