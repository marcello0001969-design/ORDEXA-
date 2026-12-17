const CLIENTS_KEY = "orderflow.clients";

const SEED_CLIENTS = [
  { id: "cli-1", nombre: "Metalmecánica del Valle", contacto: "310 455 1200", frecuente: true },
  { id: "cli-2", nombre: "Talleres Unidos S.A.", contacto: "604 322 8810", frecuente: true },
  { id: "cli-3", nombre: "Envases del Norte", contacto: "315 789 4412", frecuente: true },
  { id: "cli-4", nombre: "Carpintería Industrial Silva", contacto: "300 612 9034", frecuente: true },
];

function read() {
  try {
    const raw = localStorage.getItem(CLIENTS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(clients) {
  try {
    localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
  } catch {
    /* Respaldo en memoria si el navegador bloquea storage */
  }
}

export function loadClients() {
  const stored = read();
  if (Array.isArray(stored) && stored.length > 0) {
    return stored.map((c) => ({ ...c }));
  }
  const initial = SEED_CLIENTS.map((c) => ({ ...c }));
  write(initial);
  return initial;
}

export function saveClients(clients) {
  write(clients);
}

export function loadFrequentClients() {
  return loadClients()
    .filter((c) => c.frecuente)
    .map((c) => c.nombre);
}

