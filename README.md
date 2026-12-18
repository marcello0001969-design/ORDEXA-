# OrderFlow

**Herramienta de gestión y seguimiento de pedidos para pequeñas y medianas empresas**, especializada inicialmente en talleres, empresas de fabricación y negocios de producción.

OrderFlow centraliza el registro, organización y seguimiento de pedidos mediante una interfaz diseñada para agilizar las operaciones diarias, controlar compromisos de entrega y mantener la trazabilidad de cada solicitud.

> **Estado actual del proyecto:** **MVP `v1.0.0` liberado y funcional**, construido con tecnologías web nativas, persistencia local en el navegador (`localStorage`) y sin dependencias externas.

---

## 1. Propuesta de valor

OrderFlow está diseñado bajo un principio de **máxima velocidad operativa**: reducir al mínimo el tiempo necesario para registrar, consultar y actualizar pedidos entre tareas. Su interfaz permite trabajar desde un panel lateral fijo sin perder de vista la lista principal ni navegar entre pantallas.

**Objetivos principales:**
* Agilizar el registro de nuevos pedidos mediante atajos de teclado (`N`, `Enter`) y botones de clientes frecuentes.
* Centralizar la información operativa y los responsables asignados.
* Controlar las fechas de **Entrega estimada** e identificar oportunamente pedidos **Atrasados**.
* Mantener trazabilidad completa del historial de cambios de estado por pedido.

---

## 2. Funcionalidades implementadas (`v1.0.0`)

| Módulo | Descripción |
| :--- | :--- |
| **Iniciar sesión** | Acceso rápido mediante **usuario corto** y **PIN/contraseña** con sesión persistente y cierre de turno en 1 clic. |
| **Panel principal** | Vista directa de la lista de pedidos sin pantallas intermedias. |
| **Registro rápido** | Panel lateral fijo con clientes frecuentes, autocompletado y flujo continuo con tecla `Enter` (*"Registrar y crear otro"*). |
| **Filtros y búsqueda** | Buscador en tiempo real y contadores interactivos por estado (**Pendiente, En proceso, Listo, Entregado, Cancelado**) más filtro de **Atrasados**. |
| **Gestión de estados** | Actualización en un clic directamente desde la etiqueta en la tabla, con ajuste automático de despliegue en filas inferiores. |
| **Detalle e historial** | Modal con **Fecha de recepción**, descripción completa, registro cronológico (`Estado: A → B`) y **Eliminar pedido** con confirmación en dos pasos (solo **Administrador**). |
| **Clientes** | Directorio de empresas con buscador, registro, marcación de *Frecuente* en 1 clic y acceso directo `+ Pedido`. |
| **Configuración** | Gestión de usuarios y roles (**Administrador** / **Coordinador**) sincronizada automáticamente con el selector **Responsable**. |

---

## 3. Stack y principios técnicos

OrderFlow utiliza tecnologías web nativas para garantizar rendimiento, claridad y facilidad de mantenimiento sin frameworks ni librerías externas:

* **HTML5:** Estructura semántica y accesible con navegación por teclado y atributos ARIA.
* **CSS3:** Estilos modulares organizados mediante Design Tokens (`tokens.css`) para personalización rápida de marca.
* **JavaScript (ES Modules):** Código modular puro estructurado en capas desacopladas.
* **Persistencia:** Almacenamiento local mediante `localStorage` abstraído en repositorios.

**Principios de ingeniería aplicados:**
* Separación estricta de responsabilidades y bajo acoplamiento entre módulos.
* Fuente única de verdad (`store.js`) para el estado global de la aplicación.
* Validaciones explícitas asociadas a cada campo de formulario.
* Arquitectura preparada para migrar la capa de datos (`services/`) hacia una API REST y base de datos centralizada.

---

## 4. Estructura y arquitectura del proyecto

El código está organizado en cuatro capas independientes (`state`, `services`, `ui`, `utils`) coordinadas desde `main.js`:

```text
orderflow/
├── index.html                    # Punto de entrada único
├── README.md                     # Documentación técnica del proyecto
├── .gitignore                    # Exclusión de archivos temporales y de entorno
├── .cursor/skills/               # Guardrails, checklist QA y flujo de release
├── docs/
│   ├── registro-decisiones.md    # Bitácora oficial de decisiones (D1–D26) y glosario
│   └── bitacora-desarrollo.md    # Registro cronológico de fases, QA e incidencias
├── css/
│   ├── tokens.css                # Variables globales (colores, tipografía y estados)
│   ├── base.css                  # Reset, cuadrícula principal y adaptación del panel (D17)
│   └── components.css            # Estilos de tabla, filtros, badges, panel y avisos
└── js/
    ├── main.js                   # Inicialización, navegación y atajos globales
    ├── state/
    │   └── store.js              # Fuente única de verdad (sesión, pedidos, clientes, usuarios)
    ├── services/
    │   ├── authService.js        # Autenticación y control de sesión activa
    │   ├── userRepository.js     # Persistencia y gestión de usuarios y roles
    │   ├── clientRepository.js   # Persistencia de clientes y frecuentes
    │   └── orderRepository.js    # Persistencia de pedidos e historial de cambios
    ├── ui/
    │   ├── loginView.js          # Pantalla de inicio de sesión
    │   ├── tableView.js          # Renderizado de tabla, filtros y menú de estados
    │   ├── panelView.js          # Panel lateral fijo de registro rápido
    │   ├── detailView.js         # Modal de detalle, historial y borrado controlado
    │   ├── clientsView.js        # Directorio de clientes y acceso rápido + Pedido
    │   └── settingsView.js       # Gestión de usuarios (Admin) y perfil de turno (Coordinador)
    └── utils/
        ├── dateFormatter.js      # Formato dd/mm/aaaa, hh:mm y cálculo de atrasos
        ├── glossary.js           # Vocabulario unificado de la interfaz
        └── validators.js         # Validaciones explícitas de formularios
```

---

## 5. Requisitos y ejecución local

Solo necesitas un navegador web moderno y un servidor HTTP local (obligatorio para cargar módulos ES `type="module"`). No requiere instalar paquetes ni dependencias.

### Opción A: Visual Studio Code o Cursor (Recomendado)
1. Abre la carpeta raíz del proyecto en el editor.
2. Instala la extensión **Live Server** si aún no la tienes.
3. Haz clic derecho sobre `index.html` y selecciona **Open with Live Server**.

### Opción B: Servidor local con Python
Abre una terminal en la raíz del proyecto y ejecuta:
```bash
python -m http.server 8000
```
Luego abre `http://localhost:8000` en tu navegador (detén el servidor con `Ctrl + C`).

---

## 6. Usuarios, roles y credenciales de prueba

El sistema maneja dos roles operativos:
* **Administrador:** Acceso total a **Pedidos**, **Clientes**, gestión de usuarios en **Configuración** y eliminación controlada de pedidos en el detalle.
* **Coordinador:** Acceso operativo para registrar, consultar y actualizar **Pedidos** y **Clientes**, con vista de perfil de turno en **Configuración**.

### Credenciales iniciales (`v1.0.0`)

| Rol | Usuario | PIN/contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin` | `1234` |
| **Coordinador** | `lrojas` | `1234` |

> **Nota de seguridad:** Estas credenciales y la validación en cliente son exclusivamente para desarrollo y demostración del MVP. Para despliegue comercial en producción se implementará autenticación en servidor y base de datos centralizada.

---

## 7. Consideraciones de almacenamiento (`localStorage`)

En esta versión los datos se guardan localmente en el navegador, lo que permite operar sin configurar servidores:
* La información permanece vinculada al navegador y equipo donde se registra.
* No existe sincronización automática entre distintos dispositivos.
* Borrar la caché o datos del navegador eliminará los registros locales.

---

## 8. Documentación complementaria

* **Decisiones y glosario:** [`docs/registro-decisiones.md`](docs/registro-decisiones.md) (decisiones **D1–D26**).
* **Bitácora de desarrollo y QA:** [`docs/bitacora-desarrollo.md`](docs/bitacora-desarrollo.md).

---

## 9. Evolución futura (Hoja de ruta post-MVP)

Una vez validado el flujo operativo en empresas de fabricación y producción, las siguientes etapas contemplan:

* **Iteración v1.1 (Mejoras de UX y código):** Refactorización de estilos inline a `components.css`, edición de pedidos existentes, guardado de borrador en el formulario y exportación básica.
* **Iteración v2.0 (Escalabilidad comercial):** Migración de `services/` desde `localStorage` hacia una API REST con base de datos centralizada, autenticación en servidor, reportes de cumplimiento e indicadores de desempeño.

---

**OrderFlow** — *Organización, seguimiento y control de pedidos en un solo lugar.*
