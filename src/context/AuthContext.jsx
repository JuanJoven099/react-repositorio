import { useState } from 'react';
import { AuthContext } from '@/context/contextoAuth';

const CLAVE_STORAGE = 'catalogo_sena_usuario';

function leerUsuarioGuardado() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    return guardado ? JSON.parse(guardado) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerUsuarioGuardado);

  function iniciarSesion({ nombre, correo, ficha }) {
    const nuevoUsuario = {
      nombre: nombre.trim(),
      correo: correo.trim().toLowerCase(),
      ficha: ficha.trim(),
    };
    setUsuario(nuevoUsuario);
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(nuevoUsuario));
  }

  function cerrarSesion() {
    setUsuario(null);
    localStorage.removeItem(CLAVE_STORAGE);
  }

  return (
    <AuthContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}
