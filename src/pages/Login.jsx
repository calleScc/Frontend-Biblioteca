import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from?.pathname || '/dashboard';

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setError('');
    setCargando(true);
    try {
      await login(email, password);
      navigate(destino, { replace: true });
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="pagina-login">
      <form className="tarjeta-login" onSubmit={manejarEnvio}>
        <h1>Sistema de Biblioteca</h1>
        <p className="subtitulo">Inicia sesión para continuar</p>

        {error && <div className="mensaje-error">{error}</div>}

        <label>
          Correo
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        </label>
        <label>
          Contraseña
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        <button type="submit" disabled={cargando}>
          {cargando ? 'Ingresando...' : 'Ingresar'}
        </button>

        {authService.usandoSimulacion && (
          <div className="credenciales-demo">
            <p>Modo simulado activo — cuentas de prueba:</p>
            <code>admin@biblioteca.com / admin123 (Administrador)</code>
            <code>usuario@biblioteca.com / usuario123 (Usuario)</code>
          </div>
        )}

        <p className="volver-inicio"><Link to="/">Volver al inicio</Link></p>
      </form>
    </div>
  );
}