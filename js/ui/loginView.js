import { getState, login, subscribe } from "../state/store.js";

export function initLoginView() {
  const overlay = document.createElement("section");
  overlay.id = "vista-login";
  overlay.setAttribute("aria-label", "Iniciar sesión en OrderFlow");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "100",
    background: "var(--color-bg-app, #f8fafc)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "1rem",
  });

  overlay.innerHTML = `
    <div style="width:min(400px, 100%);background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:1.75rem;box-shadow:0 12px 28px rgba(15,23,42,0.08);">
      <div style="margin-bottom:1.25rem;">
        <span style="display:inline-block;background:#eff6ff;color:#1d4ed8;font-weight:700;font-size:12px;padding:3px 8px;border-radius:6px;margin-bottom:6px;">OrderFlow · Fabricación</span>
        <h1 style="font-size:20px;margin:0;color:#0f172a;">Iniciar sesión</h1>
        <p style="font-size:13px;color:#64748b;margin:4px 0 0;">Ingresa tu usuario corto y PIN/contraseña de turno.</p>
      </div>

      <form id="form-login" novalidate style="display:flex;flex-direction:column;gap:0.9rem;">
        <div style="display:flex;flex-direction:column;gap:4px;">
          <label for="login-usuario" style="font-size:13px;font-weight:600;color:#334155;">Usuario *</label>
          <input id="login-usuario" name="usuario" type="text" autocomplete="username" placeholder="Ej. admin o lrojas" required
            style="padding:0.55rem 0.75rem;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;">
        </div>

        <div style="display:flex;flex-direction:column;gap:4px;">
          <label for="login-pin" style="font-size:13px;font-weight:600;color:#334155;">PIN/contraseña *</label>
          <input id="login-pin" name="pin" type="password" autocomplete="current-password" placeholder="••••" required
            style="padding:0.55rem 0.75rem;border:1px solid #cbd5e1;border-radius:8px;font-size:14px;">
        </div>

        <p id="login-error" role="alert" hidden style="margin:0;font-size:13px;color:#b91c1c;background:#fee2e2;padding:0.5rem 0.7rem;border-radius:6px;"></p>

        <button type="submit" style="margin-top:4px;padding:0.65rem;background:var(--color-brand, #1d4ed8);color:#ffffff;border:none;border-radius:8px;font-weight:600;font-size:14px;cursor:pointer;">
          Iniciar sesión
        </button>
      </form>

      <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid #f1f5f9;font-size:12px;color:#64748b;">
        <span style="display:block;margin-bottom:6px;font-weight:600;">Acceso rápido de prueba (MVP):</span>
        <div style="display:flex;gap:0.5rem;">
          <button type="button" data-demo-user="admin" style="flex:1;padding:0.4rem;border:1px solid #cbd5e1;background:#f8fafc;border-radius:6px;cursor:pointer;font-size:12px;">
            Admin (<code>admin</code>)
          </button>
          <button type="button" data-demo-user="lrojas" style="flex:1;padding:0.4rem;border:1px solid #cbd5e1;background:#f8fafc;border-radius:6px;cursor:pointer;font-size:12px;">
            Coordinador (<code>lrojas</code>)
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.append(overlay);

  const form = overlay.querySelector("#form-login");
  const errorBox = overlay.querySelector("#login-error");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const usuario = form.elements.usuario.value;
    const pin = form.elements.pin.value;
    if (!usuario.trim() || !pin.trim()) {
      errorBox.textContent = "Ingresa tu usuario y PIN/contraseña.";
      errorBox.hidden = false;
      return;
    }
    const ok = login(usuario, pin);
    if (!ok) {
      errorBox.textContent = "Usuario inactivo o credenciales incorrectas.";
      errorBox.hidden = false;
      form.elements.pin.value = "";
      form.elements.pin.focus();
      return;
    }
    errorBox.hidden = true;
    form.reset();
  });

  overlay.querySelectorAll("[data-demo-user]").forEach((btn) => {
    btn.addEventListener("click", () => {
      login(btn.dataset.demoUser, "1234");
      errorBox.hidden = true;
    });
  });

  const sync = () => {
    const hasSession = Boolean(getState().session);
    overlay.style.display = hasSession ? "none" : "flex";
    if (!hasSession) form.elements.usuario.focus();
  };

  subscribe(sync);
  sync();
}
