import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/context/AuthContext';
import Catalogo from '@/pages/Catalogo';
import Inicio from '@/pages/Inicio';
import NoEncontrada from '@/pages/NoEncontrada';

function obtenerPaginaDesdeHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'inicio') return 'inicio';
  if (hash === 'catalogo') return 'catalogo';
  return '404';
}

function App() {
  const [pagina, setPagina] = useState(obtenerPaginaDesdeHash);
  const [inscritos, setInscritos] = useState([]);

  useEffect(() => {
    function manejarCambioHash() {
      setPagina(obtenerPaginaDesdeHash());
    }
    window.addEventListener('hashchange', manejarCambioHash);
    return () => window.removeEventListener('hashchange', manejarCambioHash);
  }, []);

  function navegar(destino) {
    window.location.hash = `#/${destino}`;
    setPagina(destino);
  }

  function toggleInscripcion(cursoId) {
    setInscritos((prev) =>
      prev.includes(cursoId)
        ? prev.filter((id) => id !== cursoId)
        : [...prev, cursoId]
    );
  }

  return (
    <AuthProvider>
      <div className="flex min-h-screen flex-col">
        <Navbar
          paginaActual={pagina}
          onNavegar={navegar}
          totalInscritos={inscritos.length}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          {pagina === 'inicio' && (
            <Inicio onIrACatalogo={() => navegar('catalogo')} />
          )}
          {pagina === 'catalogo' && (
            <Catalogo
              inscritos={inscritos}
              onToggleInscripcion={toggleInscripcion}
            />
          )}
          {pagina === '404' && (
            <NoEncontrada onVolverInicio={() => navegar('inicio')} />
          )}
        </main>

        <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
          ADSO 3314621 · CADPH Garzón
        </footer>
      </div>
    </AuthProvider>
  );
}

export default App;
