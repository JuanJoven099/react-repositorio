import Boton from '@/components/ui/Boton';
import Tarjeta from '@/components/ui/Tarjeta';

export default function NoEncontrada({ onVolverInicio }) {
  return (
    <Tarjeta className="mx-auto max-w-md py-8 text-center">
      <p className="text-4xl font-extrabold text-green-700">404</p>
      <h1 className="mt-2 text-xl font-bold text-slate-900">
        Página no encontrada
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        La ruta que intentaste abrir no existe en el Catálogo SENA.
      </p>
      <div className="mt-6">
        <Boton onClick={onVolverInicio}>Volver al inicio</Boton>
      </div>
    </Tarjeta>
  );
}
