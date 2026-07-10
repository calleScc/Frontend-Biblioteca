import { useAuth } from '../context/AuthContext';

export default function AdminPanel() {
  const { usuario } = useAuth();

  return (
    <div className="pagina-contenido">
      <h1>Panel de administración</h1>
      <p>Esta vista solo es visible para los usuarios con el rol de ADMINISTRADOR.</p>
      <p className="detalle-sesion">Sesión activa: {usuario.email}</p>

      <div className="tarjetas">
        <div className="tarjeta"><h3>Usuarios</h3><p>Crear, editar y eliminar usuarios del sistema.</p></div>
        <div className="tarjeta"><h3>Libros</h3><p>Gestionar el catálogo completo de libros.</p></div>
        <div className="tarjeta"><h3>Multas</h3><p>Revisar y marcar multas como pagadas.</p></div>
      </div>
    </div>
  );
}