export const ESTADOS = ["Pendiente", "En proceso", "Listo", "Entregado", "Cancelado"];

export const FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "atrasados", label: "Atrasados" },
  { id: "Pendiente", label: "Pendiente" },
  { id: "En proceso", label: "En proceso" },
  { id: "Listo", label: "Listo" },
  { id: "Entregado", label: "Entregado" },
  { id: "Cancelado", label: "Cancelado" },
];

export function registeredMessage(orderId) {
  return `${orderId} registrado`;
}

export function statusChangedMessage(orderId, newStatus) {
  return `${orderId} pasó a ${newStatus}`;
}

export function historyTransitionText(prevStatus, nextStatus) {
  return `Estado: ${prevStatus} → ${nextStatus}`;
}

