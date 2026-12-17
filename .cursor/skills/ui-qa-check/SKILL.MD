---
name: ui-qa-check
description: Lista de verificación de calidad visual, accesibilidad, permisos y comportamiento para validar cada entrega de código en OrderFlow.
---

# Checklist de Calidad UI/UX (OrderFlow)

Revisa estos puntos antes de dar por terminada una pantalla o funcionalidad:

- [ ] **Control de acceso y roles (D23–D25):** El inicio de sesión funciona con usuario corto + PIN/contraseña, persiste al recargar y oculta la gestión de usuarios en `Configuración` cuando entra un `Coordinador`.
- [ ] **Sin fuga de estados entre filas:** Cambiar el estado de un pedido actualiza únicamente ese `PED-00000` en el `store` y vuelve a renderizar la tabla limpia.
- [ ] **Posicionamiento del menú de estados:** En las últimas filas de la tabla, el menú desplegable de estados abre hacia arriba (`dropup`) o se ajusta al viewport sin desbordarse ni tapar acciones críticas.
- [ ] **Validaciones explícitas (D22.5):** Los formularios muestran mensajes de error claros debajo de cada campo inválido sin depender únicamente del tooltip nativo del navegador.
- [ ] **Accesibilidad y no dependencia del color (D10):** Los pedidos `Atrasado` muestran tanto la etiqueta de texto `"Atrasado"` como el indicador visual rojo.
- [ ] **Atajos de teclado:** La tecla `N` (fuera de inputs/textareas) abre el panel lateral de registro; `Enter` en el formulario registra y limpia para el siguiente pedido; `Escape` cierra modales o menús abiertos.
- [ ] **Responsive del panel abierto (D17):** Al abrir el panel lateral fijo, la tabla oculta la columna `Descripción` y aplica `text-overflow: ellipsis` en textos largos sin generar scroll horizontal roto.
- [ ] **Formato de fechas:** Todas las fechas visibles cumplen `dd/mm/aaaa` (y `dd/mm/aaaa hh:mm` en historial).