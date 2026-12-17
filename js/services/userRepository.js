const USERS_KEY = "orderflow.users";

const SEED = [
  { id: "usr-admin", usuario: "admin", nombre: "Esteban Vanegas", pin: "1234", rol: "Administrador", activo: true },
  { id: "usr-lrojas", usuario: "lrojas", nombre: "Laura Rojas", pin: "1234", rol: "Coordinador", activo: true },
  { id: "usr-carlos", usuario: "cruiz", nombre: "Carlos Ruiz", pin: "1234", rol: "Coordinador", activo: true },
  { id: "usr-maria", usuario: "mgomez", nombre: "María Gómez", pin: "1234", rol: "Coordinador", activo: true },
  { id: "usr-jorge", usuario: "jherrera", nombre: "Jorge Herrera", pin: "1234", rol: "Coordinador", activo: true },
];

const memory = { users: null };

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
    /* Persistencia en memoria de la pestaña si localStorage está bloqueado. */
  }
}

export function loadUsers() {
  if (memory.users) return memory.users.map((user) => ({ ...user }));
  const raw = read(USERS_KEY);
  if (raw) {
    try {
      memory.users = JSON.parse(raw);
      return memory.users.map((user) => ({ ...user }));
    } catch {
      memory.users = null;
    }
  }
  memory.users = SEED.map((user) => ({ ...user }));
  write(USERS_KEY, JSON.stringify(memory.users));
  return memory.users.map((user) => ({ ...user }));
}

export function saveUsers(users) {
  memory.users = users.map((user) => ({ ...user }));
  write(USERS_KEY, JSON.stringify(memory.users));
}

export function listActiveUsers() {
  return loadUsers().filter((user) => user.activo);
}

export function authenticateUser(usuarioInput, pinInput) {
  const cleanUser = String(usuarioInput || "").trim().toLowerCase();
  const cleanPin = String(pinInput || "").trim();
  const found = loadUsers().find(
    (u) => u.activo && u.usuario?.toLowerCase() === cleanUser && String(u.pin) === cleanPin
  );
  return found ? { ...found } : null;
}

export function getDemoSession() {
  return loadUsers().find((user) => user.rol === "Administrador" && user.activo) ?? listActiveUsers()[0];
}
