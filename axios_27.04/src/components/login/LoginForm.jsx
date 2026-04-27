// src/components/login/LoginForm.jsx
// Formulario de login con Bootstrap
// Props: onLogin (función que se llama al enviar)

import { Link } from 'react-router-dom';

function LoginForm({ onLogin }) {
  // Maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica de autenticación
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Campo de usuario */}
      <div className="mb-3">
        <label htmlFor="usuario" className="form-label">
          Usuario
        </label>
        <input
          type="text"
          className="form-control"
          id="usuario"
          placeholder="Ingresa tu usuario"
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

      {/* Botón de envío */}
      <button type="submit" className="btn btn-primary w-100">
        Iniciar Sesión
      </button>

      {/* Enlace a registro */}
      <div className="text-center mt-3">
        <small>
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </small>
      </div>
    </form>
  );
}

export default LoginForm;