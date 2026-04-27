// src/components/register/RegisterForm.jsx
// Formulario de registro con Bootstrap
// Props: onRegister (función que se llama al enviar)

import { Link } from 'react-router-dom';

function RegisterForm({ onRegister }) {
  // Maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica de registro
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Campo de nombre */}
      <div className="mb-3">
        <label htmlFor="nombre" className="form-label">
          Nombre
        </label>
        <input
          type="text"
          className="form-control"
          id="nombre"
          placeholder="Ingresa tu nombre"
        />
      </div>

      {/* Campo de email */}
      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          type="email"
          className="form-control"
          id="email"
          placeholder="Ingresa tu email"
        />
      </div>

      {/* Campo de contraseña */}
      <div className="mb-3">
        <label htmlFor="password" className="form-label">
          Contraseña
        </label>
        <input
          type="password"
          className="form-control"
          id="password"
          placeholder="Ingresa tu contraseña"
        />
      </div>

      {/* Confirmar contraseña */}
      <div className="mb-3">
        <label htmlFor="confirmarPassword" className="form-label">
          Confirmar Contraseña
        </label>
        <input
          type="password"
          className="form-control"
          id="confirmarPassword"
          placeholder="Confirma tu contraseña"
        />
      </div>

      {/* Botón de envío */}
      <button type="submit" className="btn btn-success w-100">
        Registrarse
      </button>

      {/* Enlace a login */}
      <div className="text-center mt-3">
        <small>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </small>
      </div>
    </form>
  );
}

export default RegisterForm;