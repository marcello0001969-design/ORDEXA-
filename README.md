# OrderFlow

**Herramienta de gestión y seguimiento de pedidos para pequeñas y medianas empresas**, especializada inicialmente en talleres, empresas de fabricación y negocios de producción.

OrderFlow centraliza el registro, organización y seguimiento de pedidos mediante una interfaz diseñada para agilizar las operaciones diarias, controlar compromisos de entrega y mantener la trazabilidad de cada solicitud.

> **Estado actual del proyecto:** primer corte de la pantalla **Pedidos** (lista, filtros, búsqueda y panel para registrar). Los datos de ejemplo viven en `localStorage`. Inicio de sesión, Clientes, Configuración, cambio de estado y detalle quedan para los cortes siguientes. Sin dependencias externas.

---

## 1. Propuesta de valor

OrderFlow está diseñado bajo un principio de **máxima velocidad operativa**: reducir al mínimo el tiempo necesario para registrar, consultar y actualizar pedidos entre tareas. Su interfaz permite trabajar desde un panel lateral fijo sin perder de vista la lista principal ni navegar entre pantallas.

**Objetivos principales:**
* Agilizar el registro de nuevos pedidos mediante atajos de teclado y clientes frecuentes.
* Centralizar la información operativa y los responsables asignados.
* Controlar las fechas de **Entrega estimada** e identificar oportunamente pedidos **Atrasados**.
* Mantener trazabilidad del historial de cambios de estado por pedido.

---

## 2. Funcionalidades planificadas (MVP)

| Módulo | Descripción |
| :--- | :--- |
| **Iniciar sesión** | Acceso rápido mediante **usuario corto** y **PIN/contraseña** con sesión persistente. |
| **Panel principal** | Vista directa de la lista de pedidos sin pantallas intermedias. |
| **Registro rápido** | Panel lateral fijo con clientes frecuentes, autocompletado y flujo continuo (`Enter`). |
| **Filtros y búsqueda** | Contadores interactivos por estado (**Pendiente, En proceso, Listo, Entregado, Cancelado**) y filtro de **Atrasados**. |
| **Gestión de estados** | Actualización en un clic directamente desde la etiqueta en la tabla. |
| **Detalle e historial** | Consulta de **Fecha de recepción**, datos completos y registro cronológico (`Estado: A → B`). |
| **Administración** | Gestión de usuarios y roles (**Administrador** / **Coordinador**) desde **Configuración**. |

---

## 3. Stack y principios técnicos

OrderFlow utiliza tecnologías web nativas para garantizar rendimiento, claridad y facilidad de mantenimiento sin frameworks ni librerías externas:

* **HTML5:** Estructura semántica y accesible con navegación por teclado y atributos ARIA.
* **CSS3:** Estilos modulares organizados mediante Design Tokens (`tokens.css`) para personalización rápida.
* **JavaScript (ES Modules):** Código modular puro estructurado en capas desacopladas.
* **Persistencia:** Almacenamiento local mediante `localStorage` abstraído en repositorios.

**Principios de ingeniería aplicados:**
* Separación estricta de responsabilidades y bajo acoplamiento entre módulos.
* Fuente única de verdad (`store.js`) para el estado de la aplicación.
* Validaciones explícitas asociadas a cada campo de formulario.
* Arquitectura preparada para migrar la capa de datos (`services/`) hacia una API y base de datos centralizada.

---

## 4. Estructura y arquitectura del proyecto

El código está proyectado en cuatro capas independientes (`state`, `services`, `ui`, `utils`) coordinadas desde `main.js`:

```text
orderflow/
├── index.html                    # Punto de entrada único
├── README.md                     # Documentación técnica del proyecto
├── .gitignore                    # Exclusión de archivos temporales y de entorno
├── docs/
│   └── registro-decisiones.md    # Bitácora oficial de decisiones (D1–D25) y glosario
├── css/
│   ├── tokens.css                # Variables globales (colores, tipografía y estados)
│   ├── base.css                  # Reset, cuadrícula principal y adaptación del panel
│   └── components.css            # Estilos de tabla, filtros, badges, panel y modales
└── js/
    ├── main.js                   # Inicialización de la app y atajos globales
    ├── state/
    │   └── store.js              # Fuente única de verdad (sesión, pedidos y filtros)
    ├── services/
    │   ├── authService.js        # Autenticación y control de sesión activa
    │   ├── userRepository.js     # Persistencia y gestión de usuarios
    │   └── orderRepository.js    # Persistencia de pedidos e historial de cambios
    ├── ui/
    │   ├── loginView.js          # Pantalla de inicio de sesión
    │   ├── tableView.js          # Renderizado de tabla, filtros y menú de estados
    │   ├── panelView.js          # Panel lateral fijo de registro rápido
    │   ├── detailView.js         # Modal de detalle e historial del pedido
    │   └── settingsView.js       # Gestión de usuarios en Configuración
    └── utils/
        ├── dateFormatter.js      # Formato dd/mm/aaaa y cálculo de pedidos atrasados
        ├── glossary.js           # Vocabulario unificado de la interfaz
        └── validators.js         # Validaciones explícitas de formularios
```

*(Nota: Esta estructura refleja la arquitectura objetivo del MVP y se irá verificando módulo por módulo conforme avance su implementación).*

---

## 5. Requisitos y ejecución local

Solo necesitas un navegador web moderno y un servidor HTTP local (obligatorio para cargar módulos ES `type="module"`). No requiere instalar paquetes ni dependencias.

### Opción A: Visual Studio Code o Cursor (Recomendado)
1. Abre la carpeta `orderflow` en el editor.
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
* **Administrador:** Acceso total a pedidos, clientes y gestión de usuarios (crear, editar y desactivar accesos) dentro de **Configuración**.
* **Coordinador:** Acceso operativo para registrar, consultar y actualizar pedidos y clientes (sin acceso a la gestión de usuarios).

### Credenciales iniciales (MVP)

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

## 8. Decisiones de arquitectura

Todas las decisiones de diseño, negocio, glosario y estándares técnicos se encuentran documentadas en [`docs/registro-decisiones.md`](docs/registro-decisiones.md) (decisiones **D1–D25**). Este documento se mantiene actualizado conforme evoluciona el proyecto.

---

## 9. Evolución futura (Hoja de ruta post-MVP)

Una vez validado el flujo operativo en empresas de fabricación y producción, las siguientes etapas contemplan:

* **Persistencia centralizada:** Migración de `localStorage` hacia una API REST y base de datos centralizada para trabajo multiusuario en tiempo real.
* **Seguridad en servidor:** Traslado de la autenticación y autorización al backend con manejo seguro de credenciales y permisos.
* **Nuevos módulos operativos:** Reportes e indicadores de desempeño (cumplimiento de entregas), gestión avanzada de clientes/productos y auditoría centralizada.
* **Respaldo y notificaciones:** Mecanismos automáticos de copia de seguridad y alertas tempranas de vencimiento.

---

**OrderFlow** — *Organización, seguimiento y control de pedidos en un solo lugar.*
