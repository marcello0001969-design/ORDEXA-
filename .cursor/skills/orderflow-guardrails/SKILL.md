---

### 2. `.cursor/skills/orderflow-guardrails/SKILL.md`

```markdown
---
name: orderflow-guardrails
description: Reglas obligatorias de arquitectura, glosario de términos, enfoque comercial, roles y guía técnica de desarrollo (D1–D25) para OrderFlow. Úsala siempre antes de escribir, revisar o modificar código.
---

# Guardrails de OrderFlow (D1–D25)

## 1. Enfoque de Producto y Dominio (D20, D21)
- **Concepto:** Herramienta de gestión y seguimiento de pedidos para pequeñas y medianas empresas.
- **Dominio inicial:** Empresas de fabricación y producción (talleres, metalmecánica, carpintería industrial, manufactura ligera). Todo dato de ejemplo, semilla inicial o prueba debe reflejar este sector.
- **Alcance MVP:** No agregar módulos grandes fuera de alcance (inventario, compras, MRP avanzado) sin validación previa.

## 2. Control de Acceso, Usuarios y Roles (D23, D24, D25, D26)
- **Autenticación rápida:** Login mediante **usuario corto** y **PIN/contraseña** con sesión persistente en el navegador y botón visible de **Cerrar sesión** para cambio de turno.
- **Roles permitidos:** Únicamente **Administrador** y **Coordinador**. (Prohibido usar "Operario").
  - `Administrador`: Acceso completo a pedidos, clientes y gestión de usuarios en `Configuración`.
  - `Coordinador`: Gestión operativa de pedidos y clientes; sin acceso a crear o desactivar usuarios.
- **Sincronización con Responsables:** Los usuarios activos creados en `Configuración` alimentan dinámicamente el selector `Responsable` del formulario de pedidos. Al desactivar un usuario se conserva su historial en pedidos previos.
- **Eliminación controlada de pedidos (D26):** Solo el rol `Administrador` puede eliminar pedidos definitivamente, únicamente desde el modal de detalle (`detailView.js`) y mediante confirmación en dos pasos (aviso: `"PED-00000 eliminado"`). En la tabla principal no se muestran botones de borrado para evitar clics accidentales.

## 3. Stack y Guía Técnica de Desarrollo (D18, D19, D22)
- **Stack estricto:** HTML5 semántico, CSS3 puro (variables en `tokens.css` y estilos por componentes) y JavaScript puro (ES Modules). **Prohibido** usar React, jQuery o librerías externas.
- **Simplicidad proporcional:** Incorporar buenas prácticas sin añadir capas o complejidad innecesarias para el tamaño del MVP.
- **Separación de responsabilidades y módulos independientes:**
  - `js/services/authService.js` y `js/services/userRepository.js`: Gestión de sesión, roles y usuarios en `localStorage` (preparado para migrar a API/BD).
  - `js/services/orderRepository.js`: Única capa que interactúa con `localStorage` para pedidos.
  - `js/state/store.js`: Única fuente de verdad (Single Source of Truth) para sesión activa, pedidos, filtros y estado del panel.
  - `js/utils/validators.js`: Validación explícita de campos obligatorios y formatos.
  - `js/ui/`: Manipulación del DOM y eventos por vista (`loginView.js`, `tableView.js`, `panelView.js`, `detailView.js`, `settingsView.js`). Nunca accede directo a `localStorage`.
  - `js/utils/`: Funciones pequeñas y reutilizables (`dateFormatter.js`, `glossary.js`).
- **Validaciones explícitas (D22.5):** Comprobar datos obligatorios y formatos antes de registrar. Mostrar mensajes de error claros asociados visualmente y con `aria-describedby` debajo del campo correspondiente; no depender solo de los globos nativos del navegador.
- **Documentación técnica (D22.7):** Mantener actualizado el `README.md` con instrucciones de ejecución, estructura de carpetas, formato de datos, credenciales iniciales y reglas de negocio cada vez que cambie el funcionamiento.

## 4. Glosario Obligatorio (D15, D23–D25)
Usa exactamente estos términos en toda la interfaz, mensajes y comentarios de UI:
- **Identificador:** `Pedido` con formato `PED-00000`.
- **Acción de crear:** `Registrar` (botones: `"Registrar y crear otro"` y `"Registrar y cerrar"`; aviso: `"PED-00000 registrado"`). **Prohibido** usar "Guardar" o "Crear" en los botones finales.
- **Fechas:** `Fecha de recepción` (solo en el detalle) y `Entrega estimada` (tabla, filtro, formulario y detalle). Formato estricto: `dd/mm/aaaa` y `dd/mm/aaaa hh:mm` en historial.
- **Vencidos:** `Atrasado` en la fila y `Atrasados` en el filtro (aplica cuando `entregaEstimada < hoy` y el estado no es `Entregado` ni `Cancelado`).
- **Estados permitidos (D7):** Únicamente `Pendiente`, `En proceso`, `Listo`, `Entregado`, `Cancelado`. **Prohibido** usar "Finalizado".
- **Cambio de estado:** Aviso `"PED-00000 pasó a [Estado]"` y en historial `"Estado: [A] → [B]"`.
- **Encargado:** `Responsable`.
- **Acceso y usuarios:** `Iniciar sesión`, `Cerrar sesión`, `Usuario`, `Rol` (`Administrador` / `Coordinador`).

## 5. Reglas de Velocidad y Flujo UI (D1–D17)
- Con sesión activa, la pantalla abre directo en la lista de pedidos (sin "Inicio" ni saludo).
- Menú lateral reducido a: `Pedidos`, `Clientes`, `Configuración`.
- Panel lateral fijo para registrar pedidos; con el panel abierto se oculta la columna `Descripción` y se recortan nombres largos con `...`.
- Tecla `Enter` en el formulario ejecuta `"Registrar y crear otro"` y devuelve el foco al primer campo.
- Atajo de teclado `N` (fuera de inputs) abre el panel lateral de registro.