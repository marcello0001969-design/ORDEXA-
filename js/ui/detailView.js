import { formatDate, isOverdue } from "../utils/dateFormatter.js";
import { deleteOrder, getState, setSelectedOrder, subscribe } from "../state/store.js";

function node(tag, styles = {}, text = "") {
  const el = document.createElement(tag);
  Object.assign(el.style, styles);
  if (text) el.textContent = text;
  return el;
}

export function initDetailView() {
  const dialog = node("dialog", {
    border: "none",
    borderRadius: "12px",
    padding: "0",
    width: "min(520px, 92vw)",
    margin: "auto",
    boxShadow: "0 20px 35px rgba(15, 23, 42, 0.22)",
  });
  dialog.id = "modal-detalle";

  const wrapper = node("div", { padding: "1.25rem 1.5rem" });
  const header = node("header", {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #e2e8f0",
    paddingBottom: "0.75rem",
  });

  const titleGroup = node("div");
  const titleEl = node("h2", { fontSize: "18px", margin: "2px 0 0" }, "PED-00000");
  titleEl.id = "detalle-titulo";
  titleGroup.append(node("span", { fontSize: "12px", color: "#64748b" }, "Detalle del pedido"), titleEl);

  const closeBtn = node("button", { background: "none", border: "none", fontSize: "18px", cursor: "pointer", padding: "4px 8px" }, "✕");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Cerrar detalle");

  header.append(titleGroup, closeBtn);
  const bodyEl = node("div", { paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.9rem" });
  wrapper.append(header, bodyEl);
  dialog.append(wrapper);
  document.body.append(dialog);

  const close = () => {
    if (dialog.open) dialog.close();
    setSelectedOrder(null);
  };

  closeBtn.addEventListener("click", close);
  dialog.addEventListener("close", () => {
    if (getState().selectedOrderId) setSelectedOrder(null);
  });

  const render = () => {
    const state = getState();
    const order = state.orders.find((o) => o.id === state.selectedOrderId);
    if (!order) {
      if (dialog.open) dialog.close();
      return;
    }

    const overdue = isOverdue(order.entregaEstimada, order.estado);
    const isAdmin = state.session?.rol === "Administrador";
    titleEl.textContent = `${order.id} — ${order.estado}${overdue ? " (Atrasado)" : ""}`;
    bodyEl.replaceChildren();

    const metaGrid = node("div", { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", fontSize: "13.5px" });
    const metaItem = (label, value) => {
      const box = node("div");
      box.append(node("strong", { color: "#64748b", display: "block", fontSize: "12px" }, label), document.createTextNode(value));
      return box;
    };

    metaGrid.append(
      metaItem("Cliente", order.cliente),
      metaItem("Responsable", order.responsable),
      metaItem("Fecha de recepción", formatDate(order.fechaRecepcion)),
      metaItem("Entrega estimada", formatDate(order.entregaEstimada))
    );

    const descBox = node("div", { fontSize: "13.5px" });
    descBox.append(
      node("strong", { color: "#64748b", display: "block", fontSize: "12px", marginBottom: "2px" }, "Descripción"),
      node("p", { margin: "0", background: "#f8fafc", padding: "0.65rem", borderRadius: "8px", border: "1px solid #e2e8f0" }, order.descripcion)
    );

    const histBox = node("div");
    histBox.append(node("strong", { color: "#64748b", display: "block", fontSize: "12px", marginBottom: "4px" }, "Historial de cambios"));
    const ul = node("ul", { listStyle: "none", margin: "0", padding: "0", maxHeight: "170px", overflowY: "auto" });

    const history = (order.historial ?? []).slice().reverse();
    if (history.length === 0) {
      ul.append(node("li", { fontSize: "13px", color: "#64748b" }, "Sin cambios registrados aún."));
    } else {
      history.forEach((h) => {
        const li = node("li", { padding: "0.5rem 0", borderBottom: "1px solid #f1f5f9", fontSize: "13px" });
        li.append(
          node("div", { fontWeight: "600", color: "#0f172a" }, h.detalle),
          node("div", { fontSize: "12px", color: "#64748b" }, `${h.fechaHora} · ${h.usuario}`)
        );
        ul.append(li);
      });
    }
    histBox.append(ul);
    bodyEl.append(metaGrid, descBox, histBox);

    if (isAdmin) {
      const footer = node("div", {
        marginTop: "0.5rem",
        paddingTop: "0.85rem",
        borderTop: "1px solid #e2e8f0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "0.5rem",
      });
      const hintTxt = node("span", { fontSize: "12.5px", color: "#64748b" }, "Acción irreversible (Administrador)");
      const delBtn = node(
        "button",
        {
          padding: "0.45rem 0.8rem",
          borderRadius: "8px",
          border: "1px solid #fca5a5",
          background: "#fee2e2",
          color: "#b91c1c",
          fontWeight: "600",
          fontSize: "13px",
          cursor: "pointer",
        },
        "Eliminar pedido"
      );
      delBtn.type = "button";

      let armed = false;
      delBtn.addEventListener("click", () => {
        if (!armed) {
          armed = true;
          delBtn.textContent = "Confirmar eliminación";
          delBtn.style.background = "#b91c1c";
          delBtn.style.color = "#ffffff";
          hintTxt.textContent = `¿Seguro que deseas borrar ${order.id}?`;
          hintTxt.style.color = "#b91c1c";
          return;
        }
        deleteOrder(order.id);
      });

      footer.append(hintTxt, delBtn);
      bodyEl.append(footer);
    }

    if (!dialog.open) dialog.showModal();
  };

  subscribe(render);
}
