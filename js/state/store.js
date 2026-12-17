import { getSavedSession, loginWithCredentials, logoutSession } from "../services/authService.js";
import { loadClients, loadFrequentClients, saveClients } from "../services/clientRepository.js";
import { formatDateTime, isoFromToday } from "../utils/dateFormatter.js";
import { historyTransitionText, registeredMessage, statusChangedMessage } from "../utils/glossary.js";
import { loadOrders, nextOrderId, saveOrders } from "../services/orderRepository.js";
import { listActiveUsers, loadUsers, saveUsers } from "../services/userRepository.js";

const listeners = new Set();

const state = {
  orders: [],
  clients: [],
  allUsers: [],
  users: [],
  frequentClients: [],
  session: null,
  activeView: "pedidos",
  filter: "todos",
  query: "",
  panelOpen: true,
  selectedOrderId: null,
  notice: "",
};

function emit() {
  listeners.forEach((listener) => listener(state));
}

export function getState() {
  return state;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function initStore() {
  state.orders = loadOrders();
  state.clients = loadClients();
  state.allUsers = loadUsers();
  state.users = listActiveUsers();
  state.frequentClients = loadFrequentClients();
  state.session = getSavedSession();
  emit();
}

export function login(usuario, pin) {
  const user = loginWithCredentials(usuario, pin);
  if (!user) return false;
  state.session = user;
  state.activeView = "pedidos";
  emit();
  return true;
}

export function logout() {
  logoutSession();
  state.session = null;
  state.selectedOrderId = null;
  emit();
}

export function setActiveView(view) {
  state.activeView = view;
  emit();
}

export function setFilter(filter) {
  state.filter = filter;
  emit();
}

export function setQuery(query) {
  state.query = query;
  emit();
}

export function setPanelOpen(panelOpen) {
  state.panelOpen = panelOpen;
  emit();
}

export function setSelectedOrder(orderId) {
  state.selectedOrderId = orderId;
  emit();
}

export function setNotice(notice) {
  state.notice = notice;
  emit();
}

export function registerOrder(input) {
  const order = {
    id: nextOrderId(state.orders),
    cliente: input.cliente.trim(),
    descripcion: input.descripcion.trim(),
    fechaRecepcion: isoFromToday(0),
    entregaEstimada: input.entregaEstimada,
    responsable: input.responsable,
    estado: "Pendiente",
    historial: [
      {
        fechaHora: formatDateTime(new Date()),
        detalle: "Pedido registrado",
        usuario: state.session?.nombre ?? "Sistema",
      },
    ],
  };
  state.orders = [order, ...state.orders];
  saveOrders(state.orders);
  state.notice = registeredMessage(order.id);
  if (input.closePanel) state.panelOpen = false;
  emit();
  return order;
}

export function updateOrderStatus(orderId, nextStatus) {
  let updated = false;
  state.orders = state.orders.map((order) => {
    if (order.id !== orderId || order.estado === nextStatus) return order;
    updated = true;
    const entry = {
      fechaHora: formatDateTime(new Date()),
      detalle: historyTransitionText(order.estado, nextStatus),
      usuario: state.session?.nombre ?? "Sistema",
    };
    return {
      ...order,
      estado: nextStatus,
      historial: [...(order.historial ?? []), entry],
    };
  });

  if (!updated) return;
  saveOrders(state.orders);
  state.notice = statusChangedMessage(orderId, nextStatus);
  emit();
}

export function registerClient(input) {
  const cleanName = input.nombre.trim();
  const exists = state.clients.some((c) => c.nombre.toLowerCase() === cleanName.toLowerCase());
  if (exists) {
    return { ok: false, error: "Este cliente ya está registrado." };
  }
  const newClient = {
    id: `cli-${Date.now()}`,
    nombre: cleanName,
    contacto: (input.contacto || "").trim(),
    frecuente: Boolean(input.frecuente),
  };
  state.clients = [newClient, ...state.clients];
  saveClients(state.clients);
  state.frequentClients = loadFrequentClients();
  state.notice = `Cliente ${newClient.nombre} registrado`;
  emit();
  return { ok: true };
}

export function toggleClientFrequent(clientName) {
  const found = state.clients.find((c) => c.nombre.toLowerCase() === clientName.toLowerCase());
  if (found) {
    state.clients = state.clients.map((c) =>
      c.id === found.id ? { ...c, frecuente: !c.frecuente } : c
    );
  } else {
    state.clients = [
      { id: `cli-${Date.now()}`, nombre: clientName, contacto: "", frecuente: true },
      ...state.clients,
    ];
  }
  saveClients(state.clients);
  state.frequentClients = loadFrequentClients();
  state.notice = "Lista de clientes frecuentes actualizada";
  emit();
}

export function createUser(input) {
  const cleanUser = input.usuario.trim().toLowerCase();
  const exists = state.allUsers.some((u) => u.usuario?.toLowerCase() === cleanUser);
  if (exists) {
    return { ok: false, error: "Ese usuario corto ya existe." };
  }
  const newUser = {
    id: `usr-${Date.now()}`,
    nombre: input.nombre.trim(),
    usuario: cleanUser,
    pin: input.pin.trim(),
    rol: input.rol,
    activo: true,
  };
  state.allUsers = [...state.allUsers, newUser];
  saveUsers(state.allUsers);
  state.users = listActiveUsers();
  state.notice = `Usuario ${newUser.nombre} registrado`;
  emit();
  return { ok: true };
}

export function toggleUserActive(userId) {
  if (state.session?.id === userId) {
    state.notice = "No puedes desactivar tu propio usuario en sesión.";
    emit();
    return;
  }
  state.allUsers = state.allUsers.map((u) => (u.id === userId ? { ...u, activo: !u.activo } : u));
  saveUsers(state.allUsers);
  state.users = listActiveUsers();
  state.notice = "Estado de usuario actualizado";
  emit();
}
 
export function deleteOrder(orderId) {
  if (state.session?.rol !== "Administrador") {
    state.notice = "Solo un Administrador puede eliminar pedidos.";
    emit();
    return false;
  }
  const exists = state.orders.some((o) => o.id === orderId);
  if (!exists) return false;

  state.orders = state.orders.filter((o) => o.id !== orderId);
  saveOrders(state.orders);
  if (state.selectedOrderId === orderId) state.selectedOrderId = null;
  state.notice = `${orderId} eliminado`;
  emit();
  return true;
}
