import { formatDate, isOverdue } from "../utils/dateFormatter.js";
import { ESTADOS, FILTERS } from "../utils/glossary.js";
import {
  getState,
  setFilter,
  setQuery,
  setSelectedOrder,
  subscribe,
  updateOrderStatus,
} from "../state/store.js";

const BADGE = {
  Atrasado: "atrasado",
  Pendiente: "pendiente",
  "En proceso": "proceso",
  Listo: "listo",
  Entregado: "entregado",
  Cancelado: "cancelado",
};

const FILTER_CLASS = {
  todos: "todos",
  atrasados: "atrasados",
  Pendiente: "pendiente",
  "En proceso": "proceso",
  Listo: "listo",
  Entregado: "entregado",
  Cancelado: "cancelado",
};

let openMenuOrderId = null;

function matchesQuery(order, query) {
  if (!query) return true;
  const haystack = [order.id, order.cliente, order.descripcion, order.responsable].join(" ").toLowerCase();
  return haystack.includes(query);
}

function matchesFilter(order, filter) {
  if (filter === "todos") return true;
  if (filter === "atrasados") return isOverdue(order.entregaEstimada, order.estado);
  return order.estado === filter;
}

export function selectOrders(state) {
  const query = state.query.trim().toLowerCase();
  return state.orders
    .filter((order) => matchesQuery(order, query) && matchesFilter(order, state.filter))
    .slice()
    .sort((a, b) => b.id.localeCompare(a.id));
}

function searchedOrders(state) {
  const query = state.query.trim().toLowerCase();
  return state.orders.filter((order) => matchesQuery(order, query));
}

function countFor(orders, filter) {
  if (filter === "todos") return orders.length;
  if (filter === "atrasados") return orders.filter((order) => isOverdue(order.entregaEstimada, order.estado)).length;
  return orders.filter((order) => order.estado === filter).length;
}

function renderFilters(root, state) {
  const pool = searchedOrders(state);
  root.replaceChildren();
  FILTERS.forEach((filter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter filter--${FILTER_CLASS[filter.id]}`;
    if (state.filter === filter.id) button.classList.add("is-selected");
    button.setAttribute("aria-pressed", String(state.filter === filter.id));
    button.addEventListener("click", () => setFilter(filter.id));

    const label = document.createElement("span");
    label.className = "filter__label";
    label.textContent = filter.label;

    const count = document.createElement("span");
    count.className = "filter__count";
    count.textContent = String(countFor(pool, filter.id));

    button.append(label, count);
    root.append(button);
  });
}

function cell(text, className) {
  const td = document.createElement("td");
  if (className) td.className = className;
  td.textContent = text;
  return td;
}

function buildStatusControl(order, isNearBottom, onMenuChange) {
  const td = document.createElement("td");
  td.className = "cell-status";
  td.style.position = "relative";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `badge badge--${BADGE[order.estado]}`;
  btn.textContent = `${order.estado} ▾`;
  btn.setAttribute("aria-expanded", String(openMenuOrderId === order.id));
  btn.setAttribute("aria-label", `Cambiar estado de ${order.id}, actual: ${order.estado}`);

  btn.addEventListener("click", (event) => {
    event.stopPropagation();
    openMenuOrderId = openMenuOrderId === order.id ? null : order.id;
    onMenuChange();
  });

  td.append(btn);

  if (openMenuOrderId === order.id) {
    const menu = document.createElement("div");
    menu.className = "status-menu";
    menu.setAttribute("role", "menu");
    Object.assign(menu.style, {
      position: "absolute",
      right: "0.75rem",
      zIndex: "40",
      minWidth: "155px",
      background: "#ffffff",
      border: "1px solid #cbd5e1",
      borderRadius: "8px",
      boxShadow: "0 8px 20px rgba(15, 23, 42, 0.14)",
      padding: "4px",
      display: "flex",
      flexDirection: "column",
      gap: "2px",
      ...(isNearBottom ? { bottom: "calc(100% - 2px)" } : { top: "calc(100% - 2px)" }),
    });

    ESTADOS.forEach((estado) => {
      const option = document.createElement("button");
      option.type = "button";
      option.role = "menuitem";
      option.textContent = estado;
      option.disabled = estado === order.estado;
      Object.assign(option.style, {
        textAlign: "left",
        padding: "6px 10px",
        border: "none",
        borderRadius: "5px",
        background: estado === order.estado ? "#f1f5f9" : "transparent",
        fontWeight: estado === order.estado ? "700" : "500",
        cursor: estado === order.estado ? "default" : "pointer",
        fontSize: "13px",
      });
      option.addEventListener("click", (event) => {
        event.stopPropagation();
        openMenuOrderId = null;
        updateOrderStatus(order.id, estado);
      });
      menu.append(option);
    });

    td.append(menu);
  }

  return td;
}

function renderRows(tbody, orders, onMenuChange) {
  tbody.replaceChildren();
  orders.forEach((order, index) => {
    const overdue = isOverdue(order.entregaEstimada, order.estado);
    const row = document.createElement("tr");

    const idCell = document.createElement("td");
    idCell.className = "cell-id";
    const idBtn = document.createElement("button");
    idBtn.type = "button";
    idBtn.className = "order-link";
    idBtn.textContent = order.id;
    Object.assign(idBtn.style, {
      background: "none",
      border: "none",
      padding: "0",
      font: "inherit",
      fontWeight: "700",
      color: "var(--color-brand, #1d4ed8)",
      cursor: "pointer",
      textDecoration: "underline",
    });
    idBtn.addEventListener("click", () => setSelectedOrder(order.id));
    idCell.append(idBtn);

    if (overdue) {
      const overdueBadge = document.createElement("span");
      overdueBadge.className = "badge badge--atrasado";
      overdueBadge.textContent = "Atrasado";
      overdueBadge.style.marginLeft = "6px";
      idCell.append(overdueBadge);
    }

    const clientCell = cell(order.cliente, "cell-clip");
    clientCell.title = order.cliente;

    const descriptionCell = document.createElement("td");
    descriptionCell.className = "col-descripcion";
    const description = document.createElement("span");
    description.className = "clamp";
    description.textContent = order.descripcion;
    description.title = order.descripcion;
    descriptionCell.append(description);

    const isNearBottom = orders.length >= 2 && index >= orders.length - 2;
    const statusCell = buildStatusControl(order, isNearBottom, onMenuChange);

    row.append(
      idCell,
      clientCell,
      descriptionCell,
      cell(formatDate(order.entregaEstimada), "cell-date"),
      cell(order.responsable, "cell-clip"),
      statusCell,
    );
    tbody.append(row);
  });
}

export function initTable(root) {
  const filters = root.querySelector("#filtros");
  const tbody = root.querySelector("#pedidos");
  const table = root.querySelector("#tabla-pedidos");
  const empty = root.querySelector("#vacio");
  const search = root.querySelector("#buscar");

  search.addEventListener("input", () => setQuery(search.value));
  search.closest("form").addEventListener("submit", (event) => event.preventDefault());

  const render = () => {
    const state = getState();
    const visible = selectOrders(state);
    const restoreFilterFocus = filters.contains(document.activeElement);
    renderFilters(filters, state);
    if (restoreFilterFocus) filters.querySelector(".is-selected")?.focus();
    renderRows(tbody, visible, render);
    const hasQuery = state.query.trim().length > 0;
    empty.textContent = hasQuery
      ? "Ningún pedido coincide con la búsqueda."
      : "Ningún pedido en este filtro.";
    empty.hidden = visible.length > 0;
    table.hidden = visible.length === 0;
  };

  document.addEventListener("click", () => {
    if (!openMenuOrderId) return;
    openMenuOrderId = null;
    render();
  });

  subscribe(render);
  render();
}
