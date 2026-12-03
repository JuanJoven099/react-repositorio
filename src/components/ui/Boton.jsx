export default function Boton({ children, variante = 'primario', ...props }) {
  return (
    <button className={`btn btn-${variante}`} {...props}>
      {children}
    </button>
  );
}