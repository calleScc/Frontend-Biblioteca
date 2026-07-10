import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, usuario, cargando } = useAuth();
  const location = useLocation();

  if (cargando) return null;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && usuario?.rol !== requiredRole) {
    return <Navigate to="/no-autorizado" replace />;
  }

  return children;
}