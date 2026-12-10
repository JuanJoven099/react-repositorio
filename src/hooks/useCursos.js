import { useCallback, useEffect, useState } from 'react';
import { obtenerCursos } from '@/services/cursosService';

/**
 * Hook personalizado para cargar y recargar los cursos del catálogo.
 */
export function useCursos() {
  const [cursos, setCursos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    obtenerCursos({ signal: controlador.signal })
      .then((datos) => {
        setCursos(datos);
        setError(null);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Error al cargar cursos');
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controlador.abort();
  }, [intento]);

  const recargar = useCallback(() => {
    setCargando(true);
    setError(null);
    setIntento((prev) => prev + 1);
  }, []);

  return { cursos, cargando, error, recargar };
}
