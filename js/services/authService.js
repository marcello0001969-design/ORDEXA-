import { authenticateUser, loadUsers } from "./userRepository.js";

const SESSION_KEY = "orderflow.session";

export function getSavedSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw);
    const activeUser = loadUsers().find((u) => u.id === saved.id && u.activo);
    return activeUser ? { ...activeUser } : null;
  } catch {
    return null;
  }
}

export function loginWithCredentials(usuario, pin) {
  const user = authenticateUser(usuario, pin);
  if (!user) return null;
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id }));
  } catch {
    /* Ignorar si el navegador restringe storage */
  }
  return user;
}

export function logoutSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    /* Ignorar */
  }
}
