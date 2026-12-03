export const formatearPesos = (valor) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(valor);