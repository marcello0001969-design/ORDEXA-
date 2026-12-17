import { getState, registerOrder, setPanelOpen, subscribe } from "../state/store.js";
import { validateOrder } from "../utils/validators.js";

const FIELDS = ["cliente", "descripcion", "entregaEstimada", "responsable"];

function knownClients(state) {
  const names = new Set(state.frequentClients);
  state.clients.forEach((c) => names.add(c.nombre));
  state.orders.forEach((order) => names.add(order.cliente));
  return [...names].sort((a, b) => a.localeCompare(b, "es"));
}

function showErrors(form, errors) {
  FIELDS.forEach((name) => {
    const input = form.elements[name];
    const message = errors[name] || "";
    const error = form.querySelector(`#error-${name}`);
    const field = input.closest(".field");
    input.setAttribute("aria-invalid", message ? "true" : "false");
    if (message) input.setAttribute("aria-describedby", error.id);
    else input.removeAttribute("aria-describedby");
    error.textContent = message;
    field.classList.toggle("is-invalid", Boolean(message));
  });
}

function renderChips(form, names) {
  const chips = form.querySelector("#clientes-frecuentes");
  const client = form.elements.cliente;
  chips.replaceChildren();
  names.forEach((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.textContent = name;
    button.setAttribute("aria-pressed", String(client.value === name));
    button.addEventListener("click", () => {
      client.value = name;
      const error = form.querySelector("#error-cliente");
      client.setAttribute("aria-invalid", "false");
      client.removeAttribute("aria-describedby");
      error.textContent = "";
      client.closest(".field").classList.remove("is-invalid");
      client.focus();
      syncChips(form);
    });
    chips.append(button);
  });
}

function renderKnownClients(form, state) {
  const list = form.querySelector("#clientes-conocidos");
  list.replaceChildren();
  knownClients(state).forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    list.append(option);
  });
}

function syncChips(form) {
  const value = form.elements.cliente.value;
  form.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.textContent === value));
  });
}

function fillUsers(form, stateOrUsers) {
  const users = Array.isArray(stateOrUsers) ? stateOrUsers : stateOrUsers?.users ?? [];
  const defaultName = Array.isArray(stateOrUsers) ? "" : stateOrUsers?.session?.nombre ?? "";
  const select = form.elements.responsable;
  const previousValue = select.value;

  select.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Elige un responsable";
  select.append(placeholder);

  users.forEach((user) => {
    const option = document.createElement("option");
    option.value = user.nombre;
    option.textContent = user.nombre;
    const isSelected = previousValue ? user.nombre === previousValue : user.nombre === defaultName;
    option.selected = isSelected;
    option.defaultSelected = user.nombre === defaultName;
    select.append(option);
  });
}

function resetForm(form) {
  form.reset();
  showErrors(form, {});
  syncChips(form);
}

export function initPanel(panel) {
  const form = panel.querySelector("#form-pedido");
  fillUsers(form, getState());
  renderChips(form, getState().frequentClients);
  renderKnownClients(form, getState());

  form.elements.cliente.addEventListener("input", () => syncChips(form));
  form.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.shiftKey) return;
    event.preventDefault();
    form.requestSubmit(form.querySelector('[data-action="otro"]'));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = {
      cliente: form.elements.cliente.value,
      descripcion: form.elements.descripcion.value,
      entregaEstimada: form.elements.entregaEstimada.value,
      responsable: form.elements.responsable.value,
      closePanel: event.submitter?.dataset.action === "cerrar",
    };
    const errors = validateOrder(input);
    showErrors(form, errors);
    if (Object.keys(errors).length > 0) {
      const first = FIELDS.find((name) => errors[name]);
      form.elements[first].focus();
      return;
    }
    registerOrder(input);
    resetForm(form);
    if (!input.closePanel) form.elements.cliente.focus();
  });

  panel.querySelector("#cerrar-panel")?.addEventListener("click", () => setPanelOpen(false));
  panel.querySelector("#cancelar-pedido")?.addEventListener("click", () => {
    resetForm(form);
    setPanelOpen(false);
  });

  subscribe((state) => {
    renderChips(form, state.frequentClients);
    renderKnownClients(form, state);
    fillUsers(form, state);
  });
}

