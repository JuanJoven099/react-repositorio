export default function Boton({
  children,
  variante = 'primario',
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variante} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
