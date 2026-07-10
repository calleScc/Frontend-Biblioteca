import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, isAuthenticated, esAdministrador, logout } = useAuth();
  const navigate = useNavigate();

  const manejarLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <nav className="barra-navegacion">
      <Link to="/" className="marca">Sistema de Biblioteca</Link>

      <div className="enlaces-nav">
        {isAuthenticated ? (
          <>
            <Link to="/dashboard">Inicio</Link>
            {esAdministrador && <Link to="/admin">Administración</Link>}
            <span className="usuario-actual">
              {usuario.email} <span className="insignia-rol">{usuario.rol}</span>
            </span>
            <button type="button" onClick={manejarLogout} className="boton-logout">
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/login" className="boton-login-nav">Iniciar sesión</Link>
        )}
      </div>
    </nav>
  );
}