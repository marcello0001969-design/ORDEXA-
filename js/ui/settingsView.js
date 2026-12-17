import { createUser, getState, subscribe, toggleUserActive } from "../state/store.js";

export function initSettingsView() {
  const ordersMain = document.querySelector("#lista");
  const section = document.createElement("main");
  section.className = "workspace";
  section.id = "vista-configuracion";
  section.hidden = true;
  ordersMain.insertAdjacentElement("afterend", section);

  const render = () => {
    const state = getState();
    const visible = state.activeView === "configuracion";
    section.hidden = !visible;
    section.style.display = visible ? "block" : "none";
    if (!visible) return;

    section.innerHTML = "";
    const isAdmin = state.session?.rol === "Administrador";

    if (!isAdmin) {
      section.innerHTML = `
        <header class="topbar">
          <div>
            <h1 class="page-title">Configuración · Perfil de turno</h1>
            <p class="page-subtitle">Información de tu cuenta activa en OrderFlow</p>
          </div>
        </header>
        <div style="max-width:460px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:1.25rem;margin-top:1rem;">
          <p style="margin:0 0 0.5rem;"><strong>Nombre:</strong> ${state.session?.nombre ?? "-"}</p>
          <p style="margin:0 0 0.5rem;"><strong>Usuario corto:</strong> <code>${state.session?.usuario ?? "-"}</code></p>
          <p style="margin:0 0 0.75rem;"><strong>Rol:</strong> ${state.session?.rol ?? "-"}</p>
          <p style="margin:0;font-size:13px;color:#64748b;border-top:1px solid #f1f5f9;padding-top:0.75rem;">
            La gestión de usuarios está reservada para el rol <strong>Administrador</strong>.
          </p>
        </div>
      `;
      return;
    }

    const header = document.createElement("header");
    header.className = "topbar";
    header.innerHTML = `
      <div>
        <h1 class="page-title">Configuración · Usuarios y Responsables</h1>
        <p class="page-subtitle">Los usuarios activos aparecen en el selector Responsable</p>
      </div>
    `;

    const layout = document.createElement("div");
    Object.assign(layout.style, {
      display: "grid",
      gridTemplateColumns: "minmax(260px, 320px) 1fr",
      gap: "1rem",
      alignItems: "start",
      marginTop: "1rem",
    });

    const form = document.createElement("form");
    form.noValidate = true;
    Object.assign(form.style, {
      background: "#fff",
      border: "1px solid #e2e8f0",
      borderRadius: "12px",
      padding: "1.15rem",
      display: "flex",
      flexDirection: "column",
      gap: "0.75rem",
    });
    form.innerHTML = `
      <h2 style="font-size:15px;margin:0;">Registrar usuario</h2>
      <label style="font-size:12.5px;font-weight:600;">Nombre completo *
        <input name="nombre" type="text" placeholder="Ej. Andrés Restrepo" style="width:100%;margin-top:4px;padding:0.5rem;border:1px solid #cbd5e1;border-radius:8px;">
      </label>
      <label style="font-size:12.5px;font-weight:600;">Usuario corto *
        <input name="usuario" type="text" placeholder="Ej. arestrepo" style="width:100%;margin-top:4px;padding:0.5rem;border:1px solid #cbd5e1;border-radius:8px;">
      </label>
      <label style="font-size:12.5px;font-weight:600;">PIN/contraseña *
        <input name="pin" type="text" placeholder="Ej. 1234" style="width:100%;margin-top:4px;padding:0.5rem;border:1px solid #cbd5e1;border-radius:8px;">
      </label>
      <label style="font-size:12.5px;font-weight:600;">Rol *
        <select name="rol" style="width:100%;margin-top:4px;padding:0.5rem;border:1px solid #cbd5e1;border-radius:8px;">
          <option value="Coordinador">Coordinador</option>
          <option value="Administrador">Administrador</option>
        </select>
      </label>
      <p id="usr-error" role="alert" hidden style="margin:0;font-size:12.5px;color:#b91c1c;background:#fee2e2;padding:0.45rem;border-radius:6px;"></p>
      <button type="submit" class="button button--primary">Registrar usuario</button>
    `;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = form.elements.nombre.value.trim();
      const usuario = form.elements.usuario.value.trim();
      const pin = form.elements.pin.value.trim();
      const err = form.querySelector("#usr-error");
      if (!nombre || !usuario || !pin) {
        err.textContent = "Completa nombre, usuario corto y PIN/contraseña.";
        err.hidden = false;
        return;
      }
      const res = createUser({ nombre, usuario, pin, rol: form.elements.rol.value });
      if (!res.ok) {
        err.textContent = res.error;
        err.hidden = false;
        return;
      }
      err.hidden = true;
      form.reset();
    });

    const card = document.createElement("div");
    card.className = "table-card";
    const rowsHtml = state.allUsers
      .map(
        (u) => `
        <tr>
          <td style="font-weight:600;">${u.nombre}</td>
          <td><code>${u.usuario || "-"}</code></td>
          <td>${u.rol}</td>
          <td>${u.activo ? "Activo" : "Inactivo"}</td>
          <td><button type="button" data-usr="${u.id}" class="button button--secondary button--compact">${u.activo ? "Desactivar" : "Activar"}</button></td>
        </tr>`
      )
      .join("");

    card.innerHTML = `
      <table class="orders">
        <thead>
          <tr><th>Nombre</th><th>Usuario</th><th>Rol</th><th>Estado</th><th>Acción</th></tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;

    card.querySelectorAll("[data-usr]").forEach((btn) => {
      btn.addEventListener("click", () => toggleUserActive(btn.dataset.usr));
    });

    layout.append(form, card);
    section.append(header, layout);
  };

  subscribe(render);
  render();
}
