const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const USAR_SIMULADO = import.meta.env.VITE_USE_MOCK !== 'false';

const USUARIOS_SIMULADOS = [
  { email: 'admin@biblioteca.com', password: 'admin123', nombre: 'Admin Principal', rol: 'ADMINISTRADOR' },
  { email: 'usuario@biblioteca.com', password: 'usuario123', nombre: 'Usuario Demo', rol: 'CLIENTE' },
];

function decodificarToken(token) {
  try {
    const payload = token.split('.')[1];
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

async function loginSimulado(email, password) {
  await new Promise((resolver) => setTimeout(resolver, 400));
  const encontrado = USUARIOS_SIMULADOS.find(
    (u) => u.email === email && u.password === password,
  );
  if (!encontrado) {
    throw new Error('Correo o contraseña incorrectos');
  }
  return {
    email: encontrado.email,
    nombre: encontrado.nombre,
    rol: encontrado.rol,
    token: 'token-simulado-sin-backend',
  };
}

async function loginReal(email, password) {
  const respuesta = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!respuesta.ok) {
    throw new Error('Correo o contraseña incorrectos');
  }

  const { access_token } = await respuesta.json();
  const payload = decodificarToken(access_token);

  return {
    email: payload?.email ?? email,
    nombre: payload?.email ?? email,
    rol: payload?.rol ?? 'CLIENTE',
    token: access_token,
  };
}

export const authService = {
  login: (email, password) =>
    USAR_SIMULADO ? loginSimulado(email, password) : loginReal(email, password),
  usandoSimulacion: USAR_SIMULADO,
};