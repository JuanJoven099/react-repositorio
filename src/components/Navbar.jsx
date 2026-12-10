import logoSena from '@/assets/apple-touch-icon.png';
import Boton from '@/components/ui/Boton';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar({
  paginaActual,
  onNavegar,
  totalInscritos = 0,
}) {
  const { usuario, cerrarSesion } = useAuth();

  function claseEnlace(pagina) {
    const activo = paginaActual === pagina;
    return `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
      activo
        ? 'bg-green-700 text-white'
        : 'text-slate-700 hover:bg-slate-100'
    }`;
  }

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onNavegar('inicio')}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <img
            src={logoSena}
            alt="Logo SENA"
            className="h-9 w-9 rounded-lg object-cover border border-slate-200"
          />
          <div>
            <span className="block text-base font-extrabold text-green-800 leading-tight">
              Catálogo SENA
            </span>
            <span className="block text-xs text-slate-500">
              ADSO 3314621 · CADPH Garzón
            </span>
          </div>
        </button>

        <nav className="flex items-center gap-2" aria-label="Navegación principal">
          <button
            type="button"
            onClick={() => onNavegar('inicio')}
            className={claseEnlace('inicio')}
          >
            Inicio
          </button>
          <button
            type="button"
            onClick={() => onNavegar('catalogo')}
            className={claseEnlace('catalogo')}
          >
            Catálogo
            {totalInscritos > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-800">
                {totalInscritos}
              </span>
            )}
          </button>
        </nav>

        <div className="flex items-center gap-3">
          {usuario ? (
            <>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-800">
                  {usuario.nombre}
                </p>
                <p className="text-xs text-slate-500">Ficha {usuario.ficha}</p>
              </div>
              <Boton variante="secundario" onClick={cerrarSesion}>
                Salir
              </Boton>
            </>
          ) : (
            <Boton onClick={() => onNavegar('inicio')}>Ingresar</Boton>
          )}
        </div>
      </div>
    </header>
  );
}
