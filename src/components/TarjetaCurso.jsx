import Boton from '@/components/ui/Boton';
import { formatearPesos } from '@/utils/formatos';

export default function TarjetaCurso({
  curso,
  inscrito = false,
  onToggleInscripcion,
}) {
  const gratis = curso.precio === 0;
  const sinCupos = curso.cupos <= 0 && !inscrito;

  return (
    <article className="tarjeta flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <span className="badge">{curso.categoria}</span>
          {curso.cupos > 0 ? (
            <span className="badge ok">Disponibles: {curso.cupos}</span>
          ) : (
            <span className="badge agotado">Agotado</span>
          )}
        </div>

        <h3 className="text-lg font-bold text-slate-900">{curso.nombre}</h3>

        <div className="space-y-1 text-sm text-slate-600">
          <p>👩‍🏫 {curso.instructor}</p>
          <p>
            ⏱️ {curso.horas} horas · {curso.temas.length} temas
          </p>
        </div>

        <ul className="flex flex-wrap gap-1.5" aria-label="Temas del curso">
          {curso.temas.map((tema) => (
            <li
              key={tema}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
            >
              {tema}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <span
          className={`text-sm font-bold ${
            gratis ? 'text-green-700' : 'text-slate-800'
          }`}
        >
          {gratis ? '¡Gratis en el SENA!' : formatearPesos(curso.precio)}
        </span>

        {onToggleInscripcion && (
          <Boton
            variante={inscrito ? 'secundario' : 'primario'}
            disabled={sinCupos}
            onClick={() => onToggleInscripcion(curso.id)}
          >
            {inscrito
              ? 'Inscrito ✓'
              : sinCupos
                ? 'Sin cupos'
                : 'Inscribirme'}
          </Boton>
        )}
      </div>
    </article>
  );
}
