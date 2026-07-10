import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(undefined);
const CLAVE_STORAGE = 'biblioteca_sesion';

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  // Al montar la app, revisa si ya había una sesión guardada en localStorage.
  useEffect(() => {
    const sesionGuardada = localStorage.getItem(CLAVE_STORAGE);
    if (sesionGuardada) {
      try {
        setUsuario(JSON.parse(sesionGuardada));
      } catch {
        localStorage.removeItem(CLAVE_STORAGE);
      }
    }
    setCargando(false);
  }, []);

  const login = async (email, password) => {
    const datosUsuario = await authService.login(email, password);
    setUsuario(datosUsuario);
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(datosUsuario));
    return datosUsuario;
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem(CLAVE_STORAGE);
  };

  const value = {
    usuario,
    isAuthenticated: Boolean(usuario),
    esAdministrador: usuario?.rol === 'ADMINISTRADOR',
    cargando,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (contexto === undefined) {
    throw new Error('useAuth debe usarse dentro de un <AuthProvider>');
  }
  return contexto;
}