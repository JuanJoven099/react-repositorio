import { useState } from 'react';
import TarjetaCurso from '@/components/TarjetaCurso';
import Boton from '@/components/ui/Boton';
import { useCursos } from '@/hooks/useCursos';
import { formatearPesos } from '@/utils/formatos';

export default function Catalogo({ inscritos, onToggleInscripcion }) {
  const { cursos, cargando, error, recargar } = useCursos();

  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('Todas');
  const [soloGratis, setSoloGratis] = useState(false);
  const [soloDisponibles, setSoloDisponibles] = useState(false);

  if (cargando) {
    return (
      <div className="tarjeta py-12 text-center">
        <p className="cargando text-base font-medium text-slate-600">
          Cargando cursos del catálogo…
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tarjeta space-y-4 border-red-200 bg-red-50 py-8 text-center">
        <p className="error text-sm font-semibold text-red-700">{error}</p>
        <Boton onClick={recargar}>Reintentar</Boton>
      </div>
    );
  }

  const categorias = ['Todas', ...new Set(cursos.map((c) => c.categoria))];
  const termino = busqueda.trim().toLowerCase();

  const cursosFiltrados = cursos.filter((curso) => {
    if (!curso.activo) return false;
    if (categoria !== 'Todas' && curso.categoria !== categoria) return false;
    if (soloGratis && curso.precio !== 0) return false;
    if (soloDisponibles && curso.cupos <= 0) return false;

    if (!termino) return true;

    const coincideNombre = curso.nombre.toLowerCase().includes(termino);
    const coincideInstructor = curso.instructor.toLowerCase().includes(termino);
    const coincideTema = curso.temas.some((t) =>
      t.toLowerCase().includes(termino)
    );

    return coincideNombre || coincideInstructor || coincideTema;
  });

  const cursosInscritos = cursos.filter((c) => inscritos.includes(c.id));
  const totalHoras = cursosInscritos.reduce((acc, c) => acc + c.horas, 0);
  const totalInversion = cursosInscritos.reduce((acc, c) => acc + c.precio, 0);

  function limpiarFiltros() {
    setBusqueda('');
    setCategoria('Todas');
    setSoloGratis(false);
    setSoloDisponibles(false);
  }

  const hayFiltrosActivos =
    termino !== '' || categoria !== 'Todas' || soloGratis || soloDisponibles;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Catálogo de cursos
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Busca por nombre, instructor o tema e inscríbete en tus cursos.
          </p>
        </div>

        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-sm text-green-900">
          <span className="font-bold">{cursosInscritos.length}</span>{' '}
          {cursosInscritos.length === 1 ? 'curso inscrito' : 'cursos inscritos'} ·{' '}
          <span className="font-semibold">{totalHoras} h</span> ·{' '}
          <span className="font-semibold">
            {totalInversion === 0 ? 'Gratis' : formatearPesos(totalInversion)}
          </span>
        </div>
      </div>

      <section
        className="tarjeta space-y-4"
        aria-label="Filtros del catálogo"
      >
        <div className="grid gap-3 md:grid-cols-3">
          <div className="md:col-span-2">
            <label htmlFor="buscador-cursos" className="sr-only">
              Buscar curso
            </label>
            <input
              id="buscador-cursos"
              aria-label="Buscar curso"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="🔎 Buscar por curso, instructor o tema…"
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-green-600 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="filtro-categoria" className="sr-only">
              Categoría
            </label>
            <select
              id="filtro-categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-green-600 focus:outline-none"
            >
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  Categoría: {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-700">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={soloGratis}
                onChange={(e) => setSoloGratis(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-green-700 focus:ring-green-600"
              />
              Solo cursos gratis
            </label>

            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={soloDisponibles}
                onChange={(e) => setSoloDisponibles(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-green-700 focus:ring-green-600"
              />
              Con cupos disponibles
            </label>
          </div>

          <div className="flex items-center gap-3">
            <p className="resultados text-sm font-medium text-slate-600">
              {cursosFiltrados.length}{' '}
              {cursosFiltrados.length === 1 ? 'resultado' : 'resultados'}
            </p>
            {hayFiltrosActivos && (
              <Boton variante="secundario" onClick={limpiarFiltros}>
                Limpiar
              </Boton>
            )}
          </div>
        </div>
      </section>

      {cursosFiltrados.length === 0 ? (
        <div className="tarjeta space-y-3 py-10 text-center">
          <p className="vacio text-base font-medium text-slate-600">
            No hay cursos para mostrar con esos filtros.
          </p>
          <Boton variante="secundario" onClick={limpiarFiltros}>
            Mostrar todos los cursos
          </Boton>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cursosFiltrados.map((curso) => (
            <TarjetaCurso
              key={curso.id}
              curso={curso}
              inscrito={inscritos.includes(curso.id)}
              onToggleInscripcion={onToggleInscripcion}
            />
          ))}
        </div>
      )}
    </div>
  );
}
