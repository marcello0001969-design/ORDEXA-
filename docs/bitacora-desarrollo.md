# Bitácora de Desarrollo — OrderFlow (v1.0.0)

* **Proyecto:** OrderFlow — Sistema de gestión y seguimiento de pedidos para pequeñas y medianas empresas.
* **Nicho inicial:** Talleres, empresas de fabricación y negocios de producción.
* **Autor / Responsable:** Esteban Vanegas Martínez
* **Fecha de cierre de iteración:** 17 de diciembre de 2026
* **Versión publicada:** `v1.0.0` (Tag oficial en GitHub)
* **Stack tecnológico:** HTML5 semántico, CSS3 modular (Design Tokens) y JavaScript puro (ES Modules) con persistencia en `localStorage`.

---

## 1. Propósito de la Bitácora
Documentar de forma cronológica y verificable el proceso de diseño, toma de decisiones, construcción técnica, resolución de incidencias y publicación de la primera versión funcional (**MVP v1.0.0**) de **OrderFlow**, garantizando trazabilidad para mantenimiento futuro y evolución hacia una arquitectura cliente-servidor.

---

## 2. Evolución por Fases

### Fase 1: Análisis operativo, enfoque comercial y glosario (D1–D21)
* **Objetivo:** Eliminar fricciones en la captura diaria de pedidos dentro de talleres y empresas productivas, priorizando la velocidad operativa sobre elementos decorativos.
* **Acciones clave:**
  * Se eliminaron pantallas intermedias ("Inicio", saludos y gráficas) para abrir directamente en la lista de trabajo (**D8, D9**).
  * Se definió el flujo de registro continuo mediante un **panel lateral fijo** con clientes frecuentes, autocompletado y captura con tecla `Enter` (*"Registrar y crear otro"*) sin perder de vista la tabla (**D2–D5**).
  * Se unificaron los estados operativos en cinco: **Pendiente, En proceso, Listo, Entregado y Cancelado**, más la alerta visual y de texto **Atrasado** para entregas vencidas (**D7, D10**).
  * Se estableció un **Glosario Único Obligatorio** para toda la interfaz, mensajes y código, evitando ambigüedades en fechas (`dd/mm/aaaa`) y acciones (**D15**).
  * Se focalizó la estrategia comercial inicial en pymes de fabricación y producción (**D20, D21**).

### Fase 2: Arquitectura limpia y gobernanza de desarrollo (D18–D19, D22)
* **Objetivo:** Construir una base de código modular, mantenible y sin dependencias externas, preparada para migrar `localStorage` hacia una API REST y base de datos centralizada.
* **Acciones clave:**
  * Organización del proyecto en cuatro capas independientes (`state/`, `services/`, `ui/`, `utils/`) coordinadas desde `js/main.js`.
  * Centralización de identidad visual en variables CSS (`css/tokens.css`) y estilos por componentes (`base.css`, `components.css`).
  * Configuración de reglas de proyecto y listas de verificación de calidad (`.cursor/skills/orderflow-guardrails`, `ui-qa-check`, `git-release`) junto con exclusiones de seguridad en `.gitignore`.

### Fase 3: Control de acceso, roles y administración (D23–D26)
* **Objetivo:** Incorporar trazabilidad por usuario y separación de permisos sin frenar el trabajo en equipos compartidos de taller.
* **Acciones clave:**
  * Implementación de inicio de sesión rápido mediante **usuario corto y PIN/contraseña** con sesión persistente (`authService.js`, `loginView.js`) y cierre de sesión en un clic para cambio de turno (**D23**).
  * Definición de dos roles operativos (**D24**):
    * **Administrador:** Acceso total, creación/desactivación de usuarios en **Configuración** y eliminación controlada de pedidos.
    * **Coordinador:** Operación de **Pedidos** y **Clientes**, con vista de perfil de turno en **Configuración**.
  * Sincronización automática entre los usuarios activos creados en **Configuración** y el selector **Responsable** del formulario de pedidos (**D25**).
  * Incorporación de borrado definitivo de pedidos exclusivamente dentro del modal de detalle, restringido al rol **Administrador** y con confirmación en dos pasos (**D26**).

---

## 3. Registro de Incidencias Técnicas y Soluciones Aplicadas

| N.º | Incidencia detectada | Causa raíz | Solución aplicada |
|---|---|---|---|
| **INC-01** | Bloqueo de carga de scripts (`CORS policy`) al abrir `index.html`. | Ejecución directa mediante protocolo `file:///` en lugar de servidor HTTP. | Estandarización de ejecución local con **Live Server** (`http://127.0.0.1:5500`) o `python -m http.server 8000`. |
| **INC-02** | Error `SyntaxError: Identifier 'formatDateTime' has already been declared`. | Declaración duplicada de la función de formato fecha/hora en `dateFormatter.js`. | Depuración del módulo dejando una única exportación limpia `formatDateTime`. |
| **INC-03** | Error `Cannot read properties of undefined (reading 'forEach')` en `panelView.js`. | Inconsistencia al pasar `state` frente a `state.users` en `fillUsers()`. | Blindaje de `fillUsers()` para aceptar el estado completo, actualizarse en tiempo real y preseleccionar al usuario en turno. |
| **INC-04** | Superposición del panel lateral de registro al navegar a **Clientes** o **Configuración**. | Las vistas secundarias se insertaban dentro de `#lista` y el CSS prevalecía sobre `[hidden]`. | Separación de `#vista-clientes` y `#vista-configuracion` como contenedores hermanos (`<main class="workspace">`) y control explícito de visibilidad en `syncChrome()`. |
| **INC-05** | Desbordamiento del menú de estados en las últimas filas de la tabla. | Apertura fija hacia abajo sin considerar el límite inferior del contenedor. | Detección de cercanía al final de la tabla (`isNearBottom`) para desplegar el menú hacia arriba (`bottom: calc(100% - 2px)`). |

---

## 4. Arquitectura Final Implementada (`v1.0.0`)

```text
orderflow/
├── index.html                    # Estructura semántica y puntos de montaje
├── README.md                     # Documentación técnica y guía de ejecución
├── .gitignore                    # Exclusión de archivos temporales y credenciales
├── docs/
│   ├── registro-decisiones.md    # Registro detallado de decisiones (D1–D26)
│   └── bitacora-desarrollo.md    # Bitácora cronológica de construcción y QA
├── .cursor/skills/               # Guardrails, checklist QA y flujo de release
├── css/
│   ├── tokens.css                # Variables globales de diseño y estados
│   ├── base.css                  # Layout principal y adaptación responsiva (D17)
│   └── components.css            # Tablas, filtros, badges, panel y avisos
└── js/
    ├── main.js                   # Orquestación, navegación y atajos globales (N, Escape)
    ├── state/
    │   └── store.js              # Fuente única de verdad (sesión, pedidos, clientes, usuarios)
    ├── services/
    │   ├── authService.js        # Persistencia y validación de sesión activa
    │   ├── userRepository.js     # Persistencia y gestión de usuarios y roles
    │   ├── clientRepository.js   # Persistencia de clientes y frecuentes
    │   └── orderRepository.js    # Persistencia de pedidos e historial de cambios
    ├── ui/
    │   ├── loginView.js          # Pantalla de acceso rápido
    │   ├── tableView.js          # Listado, filtros con contadores y cambio de estado en 1 clic
    │   ├── panelView.js          # Panel lateral fijo de registro rápido
    │   ├── detailView.js         # Modal de detalle, historial y borrado controlado
    │   ├── clientsView.js        # Directorio de clientes y acceso rápido + Pedido
    │   └── settingsView.js       # Gestión de usuarios (Admin) y perfil de turno (Coordinador)
    └── utils/
        ├── dateFormatter.js      # Formateo dd/mm/aaaa, hh:mm y cálculo de atrasos
        ├── glossary.js           # Constantes y mensajes unificados
        └── validators.js         # Validaciones explícitas de formularios
```

---

## 5. Resultados de Verificación (QA v1.0.0)
* [x] **Acceso y roles:** Inicio y cierre de sesión funcionales para `admin` (Administrador) y `lrojas` (Coordinador).
* [x] **Flujo de registro:** Atajo `N` abre el panel; `Enter` registra el pedido, muestra aviso `"PED-00000 registrado"` y limpia el formulario para el siguiente.
* [x] **Gestión de estados:** Cambio en 1 clic sobre la etiqueta de la fila con actualización individual y registro en historial (`Estado: A → B`).
* [x] **Control de entregas:** Detección automática de pedidos vencidos con etiqueta roja **Atrasado** y conteo en el filtro **Atrasados**.
* [x] **Seguridad operativa:** Eliminación definitiva de pedidos disponible únicamente en el modal de detalle para el rol **Administrador** con doble confirmación.
* [x] **Versionado:** Código sincronizado en `origin/main` y etiquetado oficialmente como **`v1.0.0`**.

---

## 6. Deuda Técnica y Mejoras Planificadas (v1.1 / v2.0)
1. **Refactorización de estilos inline (v1.0.1):** Migrar los estilos en línea generados desde JS (`loginView.js`, `detailView.js`, `clientsView.js`, `settingsView.js`) hacia clases modulares en `css/components.css`.
2. **Endurecimiento contra XSS y accesibilidad (v1.0.1):** Sustituir plantillas `innerHTML` con datos de usuario por nodos DOM puros (`textContent`) y asociar etiquetas `for`/`id` en todos los formularios dinámicos.
3. **Nuevas funciones operativas (v1.1):** Edición de pedidos existentes, guardado automático de borrador en el formulario y exportación de listados.
4. **Arquitectura cliente-servidor (v2.0):** Reemplazar los repositorios de `localStorage` por consumo de API REST y base de datos centralizada multiusuario.
