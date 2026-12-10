export default function Saludo({ nombre = 'aprendiz' }) {
  return (
    <h2 className="text-2xl font-bold text-slate-900">
      Hola, {nombre} 👋
    </h2>
  );
}
