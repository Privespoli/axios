// src/components/userInfo/UserInfoPage.jsx
// Página de información del usuario - muestra datos en card Bootstrap

import { useNavigate } from 'react-router-dom';

function UserInfoPage() {
  const navigate = useNavigate();

  // Maneja el cierre de sesión
  const handleCerrarSesion = () => {
    // Aquí iría la lógica de cierre de sesión
    navigate('/login');
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          {/* Card de Bootstrap */}
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">Información del Usuario</h4>
            </div>
            <div className="card-body">
              {/* Lista de datos del usuario */}
              <ul className="list-group list-group-flush">
                <li className="list-group-item">
                  <strong>Nombre:</strong> Ejemplo Usuario
                </li>
                <li className="list-group-item">
                  <strong>Email:</strong> usuario@ejemplo.com
                </li>
                <li className="list-group-item">
                  <strong>Rol:</strong> Usuario
                </li>
              </ul>
            </div>
            <div className="card-footer text-center">
              <button
                className="btn btn-danger"
                onClick={handleCerrarSesion}
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserInfoPage;