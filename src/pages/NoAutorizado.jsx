import { Link } from 'react-router-dom';

export default function NoAutorizado() {
  return (
    <div className="pagina-contenido pagina-error">
      <h1>Acceso no autorizado</h1>
      <p>Tu cuenta no tiene permisos para ver esta sección.</p>
      <Link to="/dashboard" className="boton-volver">Volver al inicio</Link>
    </div>
  );
}