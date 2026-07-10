import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { usuario, esAdministrador } = useAuth();

  return (
    <div className="pagina-contenido">
      <h1>Bienvenido, {usuario.nombre}</h1>
      <p>Rol actual: <strong>{usuario.rol}</strong></p>

      <div className="tarjetas">
        <div className="tarjeta">
          <h3>Catálogo de libros</h3>
          <p>Consulta la disponibilidad de los libros de la biblioteca.</p>
        </div>
        <div className="tarjeta">
          <h3>Mis préstamos</h3>
          <p>Revisa tus préstamos activos y tu historial.</p>
        </div>
        {esAdministrador && (
          <Link to="/admin" className="tarjeta tarjeta-admin">
            <h3>Panel de administración</h3>
            <p>Gestiona usuarios, libros y multas del sistema.</p>
          </Link>
        )}
      </div>
    </div>
  );
}