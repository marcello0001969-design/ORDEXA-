const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function validateOrder(input) {
  const errors = {};
  if (!input.cliente.trim()) errors.cliente = "Indica el cliente.";
  if (!input.descripcion.trim()) errors.descripcion = "Indica la descripción del pedido.";
  if (!input.entregaEstimada) errors.entregaEstimada = "Indica la entrega estimada.";
  else if (!ISO_DATE.test(input.entregaEstimada)) errors.entregaEstimada = "Usa una fecha válida.";
  if (!input.responsable) errors.responsable = "Elige un responsable.";
  return errors;
}
