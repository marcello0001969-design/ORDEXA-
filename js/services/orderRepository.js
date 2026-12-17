import { isoFromToday } from "../utils/dateFormatter.js";

const ORDERS_KEY = "orderflow.orders";
const VERSION_KEY = "orderflow.seedVersion";
export const SEED_VERSION = "1";

const memory = { orders: null };

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* La pestaña sigue en memoria si el navegador bloquea el almacenamiento. */
  }
}

function createSeed() {
  const rows = [
    ["PED-00125", "Metalúrgica Central", "400 piezas de corte láser en acero 1020", -1, "Carlos Ruiz", "Pendiente"],
    ["PED-00124", "Talleres Unidos", "Estructuras metálicas de soporte estructural", 5, "María Gómez", "En proceso"],
    ["PED-00123", "Envases del Norte", "1.200 troqueles para empaque de cartón", 1, "Carlos Ruiz", "Pendiente"],
    ["PED-00122", "Carpintería Industrial Silva", "15 marcos de madera cepillada técnica", 4, "Jorge Herrera", "Listo"],
    ["PED-00121", "Fundiciones Bogotá", "50 moldes de fundición gris mecanizados", -3, "María Gómez", "Entregado"],
    ["PED-00120", "Industrias Alfa", "80 bridas de acero inoxidable según plano", -6, "Jorge Herrera", "En proceso"],
    ["PED-00119", "Metalúrgica Central", "Reparación de eje de transmisión", -4, "Carlos Ruiz", "Listo"],
    ["PED-00118", "Envases del Norte", "Lote de matrices detenido por cambio de plano", 2, "María Gómez", "Cancelado"],
    ["PED-00117", "Talleres Unidos", "Bancadas soldadas para línea de corte", 8, "Esteban Vanegas", "Pendiente"],
    ["PED-00116", "Fundiciones Bogotá", "Tapas mecanizadas para registro de piso", -10, "Jorge Herrera", "Entregado"],
  ];

  return rows.map(([id, cliente, descripcion, entregaEnDias, responsable, estado]) => ({
    id,
    cliente,
    descripcion,
    fechaRecepcion: isoFromToday(Math.min(entregaEnDias - 2, -1)),
    entregaEstimada: isoFromToday(entregaEnDias),
    responsable,
    estado,
    historial: [],
  }));
}

export function loadOrders() {
  if (memory.orders) return memory.orders.map((order) => ({ ...order }));

  const storedVersion = read(VERSION_KEY);
  const raw = read(ORDERS_KEY);
  if (storedVersion === SEED_VERSION && raw) {
    try {
      memory.orders = JSON.parse(raw);
      return memory.orders.map((order) => ({ ...order }));
    } catch {
      memory.orders = null;
    }
  }

  memory.orders = createSeed();
  write(ORDERS_KEY, JSON.stringify(memory.orders));
  write(VERSION_KEY, SEED_VERSION);
  return memory.orders.map((order) => ({ ...order }));
}

export function saveOrders(orders) {
  memory.orders = orders.map((order) => ({ ...order }));
  write(ORDERS_KEY, JSON.stringify(memory.orders));
  write(VERSION_KEY, SEED_VERSION);
}

export function nextOrderId(orders) {
  const max = orders.reduce((highest, order) => {
    const value = Number(String(order.id).replace("PED-", ""));
    return Number.isFinite(value) ? Math.max(highest, value) : highest;
  }, 0);
  return `PED-${String(max + 1).padStart(5, "0")}`;
}
