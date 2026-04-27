// src/components/login/LoginPage.jsx
// Página de login - contiene el formulario dentro de una card Bootstrap

import LoginForm from './LoginForm';

function LoginPage() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          {/* Card de Bootstrap */}
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">Iniciar Sesión</h4>
            </div>
            <div className="card-body">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;