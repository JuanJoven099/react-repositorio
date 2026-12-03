import { useEffect, useState } from 'react';
import { obtenerCursos } from '@/services/cursosService';
export function useCursos() {
  const [cursos, setCursos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    obtenerCursos()
      .then(setCursos)
      .catch(setError)
      .finally(() => setCargando(false));
  }, []);
  return { cursos, cargando, error };
}