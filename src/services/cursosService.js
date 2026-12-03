const API_URL = import.meta.env.VITE_API_URL;
export async function obtenerCursos() {
  const respuesta = await fetch(`${API_URL}/cursos`);
  if (!respuesta.ok) throw new Error('No se pudieron cargar los cursos');
  return respuesta.json();
}

const curso = {
  nombre: 'React desde cero',
  instructor: 'Ing. Carolina Pérez',
  horas: 40,
  precio: 0,
  temas: ['JSX', 'Componentes', 'Props', 'Estado'],
};

function App() {
  const gratis = curso.precio === 0;
  console.log('Temas del curso:', curso.temas);

  return (
    <article className="tarjeta">
      <h2>{curso.nombre.toUpperCase()}</h2>
      <p>👩‍🏫 {curso.instructor}</p>
      <p>⏱️ {curso.horas} horas · {curso.temas.length} temas</p>
      <p>Temas: {curso.temas.join(' · ')}</p>
      <span className={gratis ? 'badge ok' : 'badge'}>
        {gratis ? '¡Gratis en el SENA!' : `$${curso.precio}`}
      </span>
    </article>
  );
}