import {
    getState,
    registerClient,
    setActiveView,
    setPanelOpen,
    subscribe,
    toggleClientFrequent,
  } from "../state/store.js";
  
  let searchQuery = "";
  
  export function initClientsView() {
    const ordersMain = document.querySelector("#lista");
    const section = document.createElement("main");
    section.className = "workspace";
    section.id = "vista-clientes";
    section.hidden = true;
    ordersMain.insertAdjacentElement("afterend", section);
  
    const render = () => {
      const state = getState();
      const visible = state.activeView === "clientes";
      section.hidden = !visible;
      section.style.display = visible ? "block" : "none";
      if (!visible) return;
  
      const map = new Map();
      state.clients.forEach((c) => {
        map.set(c.nombre.toLowerCase(), {
          nombre: c.nombre,
          contacto: c.contacto || "—",
          frecuente: Boolean(c.frecuente),
          activos: 0,
          total: 0,
        });
      });
  
      state.orders.forEach((order) => {
        const key = order.cliente.toLowerCase();
        const item = map.get(key) ?? {
          nombre: order.cliente,
          contacto: "—",
          frecuente: state.frequentClients.includes(order.cliente),
          activos: 0,
          total: 0,
        };
        item.total += 1;
        if (order.estado !== "Entregado" && order.estado !== "Cancelado") item.activos += 1;
        map.set(key, item);
      });
  
      const filtered = [...map.values()]
        .filter((c) => c.nombre.toLowerCase().includes(searchQuery.trim().toLowerCase()))
        .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  
      section.innerHTML = "";
      const header = document.createElement("header");
      header.className = "topbar";
      header.innerHTML = `
        <div>
          <h1 class="page-title">Clientes</h1>
          <p class="page-subtitle">Directorio de empresas y accesos rápidos para pedidos</p>
        </div>
        <input id="buscar-cliente" type="search" placeholder="Buscar cliente..." style="padding:0.5rem 0.75rem;border:1px solid #cbd5e1;border-radius:8px;width:240px;">
      `;
  
      const searchInput = header.querySelector("#buscar-cliente");
      searchInput.value = searchQuery;
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        render();
        const restored = section.querySelector("#buscar-cliente");
        restored?.focus();
        restored?.setSelectionRange(searchQuery.length, searchQuery.length);
      });
  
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
        <h2 style="font-size:15px;margin:0;">Registrar cliente</h2>
        <label style="font-size:12.5px;font-weight:600;">Nombre o empresa *
          <input name="nombre" type="text" placeholder="Ej. Aceros Antioquia S.A.S." style="width:100%;margin-top:4px;padding:0.5rem;border:1px solid #cbd5e1;border-radius:8px;">
        </label>
        <label style="font-size:12.5px;font-weight:600;">Teléfono o contacto
          <input name="contacto" type="text" placeholder="Ej. 300 123 4567" style="width:100%;margin-top:4px;padding:0.5rem;border:1px solid #cbd5e1;border-radius:8px;">
        </label>
        <label style="display:flex;align-items:center;gap:0.5rem;font-size:13px;cursor:pointer;">
          <input type="checkbox" name="frecuente" checked> Mostrar como cliente frecuente
        </label>
        <p id="cli-error" role="alert" hidden style="margin:0;font-size:12.5px;color:#b91c1c;background:#fee2e2;padding:0.45rem;border-radius:6px;"></p>
        <button type="submit" class="button button--primary">Registrar cliente</button>
      `;
  
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = form.elements.nombre.value.trim();
        const err = form.querySelector("#cli-error");
        if (!nombre) {
          err.textContent = "Ingresa el nombre del cliente.";
          err.hidden = false;
          return;
        }
        const res = registerClient({
          nombre,
          contacto: form.elements.contacto.value.trim(),
          frecuente: form.elements.frecuente.checked,
        });
        if (!res.ok) {
          err.textContent = res.error;
          err.hidden = false;
          return;
        }
        err.hidden = true;
        form.reset();
        form.elements.frecuente.checked = true;
      });
  
      const card = document.createElement("div");
      card.className = "table-card";
      const rowsHtml = filtered
        .map(
          (c) => `
          <tr>
            <td style="font-weight:600;">${c.nombre}</td>
            <td>${c.contacto}</td>
            <td>${c.activos}</td>
            <td>${c.total}</td>
            <td><button type="button" data-freq="${c.nombre}" class="chip" aria-pressed="${c.frecuente}">${c.frecuente ? "★ Frecuente" : "Marcar frecuente"}</button></td>
            <td><button type="button" data-ped="${c.nombre}" class="button button--secondary button--compact">+ Pedido</button></td>
          </tr>`
        )
        .join("");
  
      card.innerHTML = `
        <table class="orders">
          <thead>
            <tr><th>Cliente</th><th>Contacto</th><th>En curso</th><th>Total</th><th>Acceso rápido</th><th>Acción</th></tr>
          </thead>
          <tbody>${rowsHtml || '<tr><td colspan="6" style="text-align:center;padding:1.5rem;">Sin resultados.</td></tr>'}</tbody>
        </table>
      `;
  
      card.querySelectorAll("[data-freq]").forEach((btn) => {
        btn.addEventListener("click", () => toggleClientFrequent(btn.dataset.freq));
      });
  
      card.querySelectorAll("[data-ped]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setActiveView("pedidos");
          setPanelOpen(true);
          const inp = document.querySelector("#cliente");
          if (inp) {
            inp.value = btn.dataset.ped;
            inp.dispatchEvent(new Event("input", { bubbles: true }));
            document.querySelector("#descripcion")?.focus();
          }
        });
      });
  
      layout.append(form, card);
      section.append(header, layout);
    };
  
    subscribe(render);
    render();
  }
  