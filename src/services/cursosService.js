const API_URL = import.meta.env.VITE_API_URL?.trim();

/**
 * Obtiene el listado de cursos desde VITE_API_URL o desde /cursos.json local.
 * @param {{ signal?: AbortSignal }} [opciones]
 */
export async function obtenerCursos({ signal } = {}) {
  const endpoint = API_URL ? `${API_URL}/cursos` : '/cursos.json';
  const respuesta = await fetch(endpoint, { signal });

  if (!respuesta.ok) {
    throw new Error('No se pudieron cargar los cursos');
  }

  return respuesta.json();
}
