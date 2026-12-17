import { initClientsView } from "./ui/clientsView.js";
import { initDetailView } from "./ui/detailView.js";
import { initLoginView } from "./ui/loginView.js";
import { initPanel } from "./ui/panelView.js";
import { initSettingsView } from "./ui/settingsView.js";
import {
  getState,
  initStore,
  logout,
  setActiveView,
  setNotice,
  setPanelOpen,
  subscribe,
} from "./state/store.js";
import { initTable } from "./ui/tableView.js";

const app = document.querySelector(".app");
const opener = document.querySelector("#abrir-panel");
const notice = document.querySelector("#aviso");
const ordersMain = document.querySelector("#lista");
let noticeTimer = 0;

initStore();
initLoginView();
initTable(ordersMain);
initPanel(document.querySelector("#panel-registro"));
initDetailView();
initClientsView();
initSettingsView();

document.querySelector(".session__logout")?.addEventListener("click", logout);

const navButtons = [...document.querySelectorAll(".nav-item")];
navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const label = btn.textContent.trim();
    if (label === "Pedidos") setActiveView("pedidos");
    if (label === "Clientes") setActiveView("clientes");
    if (label === "Configuración") setActiveView("configuracion");
  });
});

function syncChrome() {
  const state = getState();
  if (state.session) {
    document.querySelector("#sesion-nombre").textContent = state.session.nombre;
    document.querySelector("#sesion-rol").textContent = state.session.rol;
  }

  const inOrders = state.activeView === "pedidos";
  const showPanel = inOrders && state.panelOpen;
  const panelEl = document.querySelector("#panel-registro");

  ordersMain.hidden = !inOrders;
  ordersMain.style.display = inOrders ? "" : "none";

  app.classList.toggle("is-panel-open", showPanel);
  if (opener) {
    opener.hidden = !inOrders || state.panelOpen;
    opener.style.display = !inOrders || state.panelOpen ? "none" : "";
  }
  if (panelEl) {
    panelEl.hidden = !showPanel;
    panelEl.style.display = showPanel ? "" : "none";
  }

  navButtons.forEach((btn) => {
    const label = btn.textContent.trim();
    const active =
      (label === "Pedidos" && state.activeView === "pedidos") ||
      (label === "Clientes" && state.activeView === "clientes") ||
      (label === "Configuración" && state.activeView === "configuracion");
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-current", active ? "page" : "false");
  });

  notice.textContent = state.notice;
  notice.hidden = !state.notice;
}

subscribe(syncChrome);
syncChrome();

opener?.addEventListener("click", () => {
  setActiveView("pedidos");
  setPanelOpen(true);
  document.querySelector("#cliente").focus();
});

subscribe((state) => {
  window.clearTimeout(noticeTimer);
  if (!state.notice) return;
  noticeTimer = window.setTimeout(() => setNotice(""), 5000);
});

document.addEventListener("keydown", (event) => {
  if (!getState().session) return;
  const typing = event.target.closest("input, textarea, select");
  if ((event.key === "n" || event.key === "N") && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
    event.preventDefault();
    setActiveView("pedidos");
    setPanelOpen(true);
    document.querySelector("#cliente").focus();
  }
  if (event.key === "Escape" && getState().panelOpen && getState().activeView === "pedidos") {
    setPanelOpen(false);
  }
});

