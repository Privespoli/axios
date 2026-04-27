// src/components/register/RegisterPage.jsx
// Página de registro - contiene el formulario dentro de una card Bootstrap

import RegisterForm from './RegisterForm';

function RegisterPage() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          {/* Card de Bootstrap */}
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">Registrarse</h4>
            </div>
            <div className="card-body">
              <RegisterForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;