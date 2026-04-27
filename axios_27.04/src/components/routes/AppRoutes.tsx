// src/components/routes/AppRoutes.js
// Este componente define las rutas de la aplicación
// Cada Route conecta una URL con un componente

import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../login/LoginPage.jsx';
import RegisterPage from '../register/RegisterPage.jsx';
import UserInfoPage from '../userInfo/UserInfoPage.jsx';

function AppRoutes() {
  return (
    <Routes>
      {/* Ruta raíz redirige a /login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Ruta de login */}
      <Route path="/login" element={<LoginPage />} />

      {/* Ruta de registro */}
      <Route path="/register" element={<RegisterPage />} />

      {/* Ruta de información de usuario */}
      <Route path="/userInfo" element={<UserInfoPage />} />
    </Routes>
  );
}

export default AppRoutes;