import { useState } from 'react';
import Saludo from '@/components/Saludo';
import Boton from '@/components/ui/Boton';
import Tarjeta from '@/components/ui/Tarjeta';
import { useAuth } from '@/hooks/useAuth';

export default function Inicio({ onIrACatalogo }) {
  const { usuario, iniciarSesion, cerrarSesion } = useAuth();
  const [formulario, setFormulario] = useState({
    nombre: '',
    correo: '',
    ficha: '3314621',
  });
  const [errorForm, setErrorForm] = useState('');

  function manejarCambio(e) {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
    if (errorForm) setErrorForm('');
  }

  function manejarEnvio(e) {
    e.preventDefault();

    if (formulario.nombre.trim().length < 3) {
      setErrorForm('Ingresa tu nombre completo (mínimo 3 caracteres).');
      return;
    }

    if (!formulario.correo.trim().toLowerCase().endsWith('@soy.sena.edu.co')) {
      setErrorForm('Usa tu correo institucional (@soy.sena.edu.co).');
      return;
    }

    if (!/^\d{7}$/.test(formulario.ficha.trim())) {
      setErrorForm('La ficha debe tener exactamente 7 dígitos.');
      return;
    }

    iniciarSesion(formulario);
    setFormulario({ nombre: '', correo: '', ficha: '3314621' });
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-gradient-to-br from-green-700 to-emerald-900 p-8 text-white shadow-md">
        <p className="text-xs font-semibold uppercase tracking-wider text-green-200">
          SENA · CADPH Garzón · Regional Huila
        </p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
          Catálogo de Cursos ADSO
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-green-100 sm:text-base">
          Explora los cursos disponibles de formación complementaria y
          tecnológica, filtra por categoría o costo e inscríbete con tu cuenta
          de aprendiz.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Boton
            variante="secundario"
            onClick={onIrACatalogo}
            className="border-0 bg-white text-green-800 hover:bg-green-50"
          >
            Ver catálogo de cursos →
          </Boton>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <Tarjeta titulo="Tu sesión de aprendiz">
          {usuario ? (
            <div className="space-y-4">
              <Saludo nombre={usuario.nombre} />
              <div className="space-y-1 text-sm text-slate-600">
                <p>
                  <span className="font-semibold text-slate-800">Correo:</span>{' '}
                  {usuario.correo}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">Ficha:</span>{' '}
                  {usuario.ficha}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <Boton onClick={onIrACatalogo}>Ir al catálogo</Boton>
                <Boton variante="secundario" onClick={cerrarSesion}>
                  Cerrar sesión
                </Boton>
              </div>
            </div>
          ) : (
            <form onSubmit={manejarEnvio} className="space-y-3" noValidate>
              <p className="text-sm text-slate-600">
                Identifícate para personalizar tu experiencia en el catálogo.
              </p>

              <div>
                <label
                  htmlFor="nombre"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Nombre completo
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  value={formulario.nombre}
                  onChange={manejarCambio}
                  placeholder="Ej. Juan Fernando"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="correo"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Correo SENA
                </label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  value={formulario.correo}
                  onChange={manejarCambio}
                  placeholder="aprendiz@soy.sena.edu.co"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ficha"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Número de ficha (7 dígitos)
                </label>
                <input
                  id="ficha"
                  name="ficha"
                  type="text"
                  inputMode="numeric"
                  maxLength={7}
                  value={formulario.ficha}
                  onChange={manejarCambio}
                  placeholder="3314621"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none"
                />
              </div>

              {errorForm && (
                <p className="text-xs font-medium text-red-600" role="alert">
                  {errorForm}
                </p>
              )}

              <Boton type="submit" className="w-full">
                Ingresar como aprendiz
              </Boton>
            </form>
          )}
        </Tarjeta>

        <Tarjeta titulo="¿Qué incluye este proyecto?">
          <ul className="space-y-2.5 text-sm text-slate-600">
            <li>✅ Estructura escalable por tipo (components, pages, hooks, services, context, utils).</li>
            <li>✅ Carga de datos con <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">useEffect</code>, <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">fetch</code> y estados de carga/error.</li>
            <li>✅ Buscador controlado, filtros combinados y valores derivados sin estado redundante.</li>
            <li>✅ Inscripción inmutable con estado compartido entre barra de navegación y catálogo.</li>
          </ul>
        </Tarjeta>
      </div>
    </div>
  );
}
