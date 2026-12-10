export default function Tarjeta({ titulo, children, className = '' }) {
  return (
    <section className={`tarjeta ${className}`.trim()}>
      {titulo && (
        <h3 className="mb-3 text-lg font-bold text-slate-800">{titulo}</h3>
      )}
      <div className="tarjeta-cuerpo">{children}</div>
    </section>
  );
}
