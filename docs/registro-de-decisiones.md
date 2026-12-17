# OrderFlow: registro de decisiones de la sesión

Fecha: del 10 al 17 de diciembre de 2026 (última actualización: 17 de diciembre de 2026)
Responsable: Esteban Vanegas Martínez
Fase: Revisión de la bitácora, definición del enfoque comercial, control de acceso y preparación técnica del desarrollo

Cada decisión indica su porqué y su estado. Todas las decisiones de diseño, negocio, roles y arquitectura de la v1 han sido confirmadas por Esteban.

## Decisiones

| N.º | Decisión | Porqué | Estado |
|---|---|---|---|
| D1 | El usuario principal registra pedidos todo el día y entre tareas; el diseño prioriza velocidad. | Define el criterio de toda la interfaz: menos clics, menos campos, menos decoración. | Confirmada |
| D2 | Registrar un pedido se hace en un panel lateral fijo, sin cambiar de pantalla. | Quien interrumpe y retoma el trabajo no debe perder de vista la lista ni navegar. | Confirmada por Esteban el 15/12/2026 |
| D3 | El formulario pide solo cliente, descripción, entrega estimada y responsable. Número y fecha de recepción son automáticos. | Menos campos, menos tiempo por pedido y menos errores de digitación. | Confirmada por Esteban el 15/12/2026 |
| D4 | Se ofrecen clientes frecuentes como botones y autocompletado en el campo cliente. | Los mismos clientes se repiten; evita escribir nombres completos. | Confirmada por Esteban el 15/12/2026 |
| D5 | Enter registra el pedido y deja listo el formulario para otro ("Registrar y crear otro"); "Registrar y cerrar" es la opción secundaria. | El flujo habitual es registrar varios pedidos seguidos. | Confirmada por Esteban el 15/12/2026 |
| D6 | El estado se cambia con un clic sobre la etiqueta de la propia tabla. | Quita el recorrido ⋮ → Actualizar estado, que son tres pasos para la acción más frecuente. | Confirmada por Esteban el 15/12/2026 |
| D7 | Se unifican los estados en cinco: Pendiente, En proceso, Listo, Entregado y Cancelado. Desaparece "Finalizado". | En la maqueta inicial "Finalizado" y "Entregado" se confundían y no había un flujo claro. | Confirmada por Esteban el 11/12/2026 |
| D8 | La pantalla abre directo en la lista de pedidos; se elimina "Inicio" y el saludo. | El usuario llega a trabajar, no a leer un resumen. | Confirmada por Esteban el 15/12/2026 |
| D9 | Se quitan las gráficas de las tarjetas y los dos bloques promocionales; los indicadores pasan a ser una franja de filtros con contadores. | No aportan a la tarea diaria y ocupaban el espacio de la tabla. Los contadores sirven además como filtro por estado. | Confirmada por Esteban el 15/12/2026 |
| D10 | Los pedidos con entrega vencida y sin cerrar se marcan con la palabra "Atrasado" y color rojo, además de tener su filtro. | Se le dice al usuario qué atender primero; la palabra evita depender solo del color. | Confirmada por Esteban el 15/12/2026 |
| D11 | El menú lateral se reduce a Pedidos, Clientes y Configuración; Seguimiento y Reportes quedan fuera. | La v1 solo cubre registro y seguimiento; reportes está declarado para etapas futuras. | Confirmada por Esteban el 15/12/2026 |
| D12 | Al hacer clic en el número del pedido se abre el detalle con su historial de cambios; cada cambio de estado se anota ahí. | La v1 exige consultar detalles e historial. | Confirmada por Esteban el 15/12/2026 |
| D13 | La tabla muestra solo la entrega estimada (con fecha completa, día/mes/año); la fecha de recepción queda en el detalle. | Ahorra una columna y la entrega es la fecha que decide la prioridad. | Confirmada por Esteban el 15/12/2026 |
| D14 | Se corrigen las inconsistencias de la maqueta: PED-00125 existe en la lista, PED-00124 figura "En proceso" como dice su historial. | Un prototipo con datos contradictorios confunde las pruebas con usuarios. | Aplicada |
| D15 | Se unifica el vocabulario de toda la interfaz con un glosario (ver abajo): un solo término por concepto, una sola forma de escribir las fechas y un solo verbo para cada acción. | En la primera versión el mismo concepto aparecía con varios nombres ("Entrega", "Entrega estimada", "Recepción"; "guardado" y "registrado"; fechas con y sin año). Esto confunde al usuario y a quien programe después. | Confirmada por Esteban el 11/12/2026 |
| D16 | Se elimina de la bitácora de la primera sesión el texto suelto "o89" de la Actividad 3 (quedó pegado a "Se definieron elementos como:"). | Era un término sin significado en el documento; Esteban indicó el 13/12/2026 que debía omitirse. Se aclara que "omitir" se refería a este término y no al diseño. | Confirmada por Esteban el 13/12/2026 y aplicada |
| D17 | La tabla de pedidos se adapta al espacio: con el panel abierto oculta la columna Descripción y recorta con "…" los nombres largos. | En la maqueta la columna Responsable se salía de la tabla y quedaba encima del panel de registro. | Aplicada |
| D18 | La tecnología del aplicativo es HTML, CSS y JavaScript puro, sin React. | Es lo que se vio en el curso y lo que dice la descripción del Project. Reemplaza lo planteado en la bitácora de la primera sesión (React). | Confirmada por Esteban el 14/12/2026 |
| D19 | El código seguirá buenas prácticas de programación en HTML, CSS y JavaScript. | Esteban lo pidió para que el código sea ordenado y fácil de ampliar en las fases posteriores. | Confirmada por Esteban el 14/12/2026 |
| D20 | OrderFlow se especializará inicialmente en empresas pequeñas y medianas dedicadas a fabricación y producción. | Permite resolver necesidades concretas de talleres y empresas productivas —registro de pedidos, responsables, fechas de entrega y seguimiento— antes de ampliar el mercado a otros sectores. | Confirmada por Esteban el 15/12/2026 |
| D21 | El concepto del producto será: “Una herramienta de gestión y seguimiento de pedidos para pequeñas y medianas empresas”. Su primera especialización comercial será fabricación y producción. | Define con claridad qué problema resuelve OrderFlow y comunica su propuesta de valor sin limitar su posible expansión futura. | Confirmada por Esteban el 15/12/2026 |
| D22 | Se adopta una guía técnica de desarrollo: HTML semántico; CSS organizado mediante variables y componentes; JavaScript separado por responsabilidades; módulos independientes; validaciones; código reutilizable; y documentación técnica. | Establece criterios de calidad desde el inicio para mantener el código comprensible, mantenible, verificable y preparado para incorporar nuevas funciones. | Confirmada por Esteban el 15/12/2026 |
| D23 | El acceso a OrderFlow se realiza mediante **usuario corto y PIN/contraseña**, con sesión persistente para no interrumpir la jornada y cierre de sesión rápido para cambio de turno. | Agiliza el ingreso en equipos compartidos de taller o planta sin perder la velocidad de apertura directa en pedidos (D1, D8). | Confirmada por Esteban el 16/12/2026 |
| D24 | Se establecen dos roles del sistema: **Administrador** (acceso total y gestión de usuarios) y **Coordinador** (gestión operativa de pedidos y clientes). | Se adapta a la estructura real de talleres y pymes productivas sin añadir complejidad innecesaria al MVP. | Confirmada por Esteban el 16/12/2026 |
| D25 | La creación, edición y desactivación de usuarios se realiza dentro de la vista **Configuración** (visible solo para Administradores) y alimenta automáticamente la lista de **Responsables** en el formulario de pedidos. | Mantiene el menú lateral en 3 opciones (D11), elimina nombres fijos en el código y conserva el historial de usuarios inactivos. | Confirmada por Esteban el 16/12/2026 |
| D26 | La eliminación definitiva de pedidos se ubica dentro del modal de detalle del pedido, requiere confirmación en dos pasos y está restringida al rol **Administrador**. | Evita borrados accidentales en la tabla principal durante la operación rápida (D1, D6) y mantiene la trazabilidad operativa para Coordinadores (quienes usan el estado Cancelado). | Confirmada por Esteban el 17/12/2026 |

## Glosario de términos (D15, D23–D25)

| Concepto | Término único | Dónde se usa |
|---|---|---|
| Cada solicitud de un cliente | Pedido (número con formato PED-00000) | Menú, título, tabla, panel |
| Crear un pedido | Registrar (botones "Registrar y crear otro" y "Registrar y cerrar"; mensaje "PED-00126 registrado") | Panel y avisos |
| Fecha en que llega el pedido | Fecha de recepción | Detalle |
| Fecha prometida al cliente | Entrega estimada | Tabla, filtro, formulario y detalle |
| Pedido con entrega estimada vencida y sin cerrar | Atrasado (en la fila) y Atrasados (en el filtro) | Tabla y filtros |
| Cambio de estado | "pasó a" en los avisos (PED-00124 pasó a En proceso) y "Estado: A → B" en el historial | Avisos e historial |
| Estados | Pendiente, En proceso, Listo, Entregado, Cancelado | Toda la interfaz |
| Formato de fechas | dd/mm/aaaa; fecha y hora como dd/mm/aaaa hh:mm | Tabla, detalle e historial |
| Persona a cargo | Responsable | Tabla, filtro, formulario y detalle |
| Control de acceso | Iniciar sesión, Cerrar sesión, Usuario, Rol (Administrador / Coordinador) | Pantalla de acceso, barra lateral y Configuración |
| Eliminar un pedido | Eliminar pedido (botón en detalle con confirmación en dos pasos y aviso `"PED-00000 eliminado"`) | Modal de detalle (solo Administrador) |

Significado de los estados: **Pendiente** (recibido, sin iniciar), **En proceso** (en trabajo), **Listo** (terminado, por entregar), **Entregado** (recibido por el cliente) y **Cancelado** (no se hará).

## Enfoque del producto y mercado objetivo (D20, D21)

**Concepto del proyecto:** OrderFlow es una herramienta de gestión y seguimiento de pedidos para pequeñas y medianas empresas.

**Especialización inicial:** empresas de fabricación y producción, incluidos talleres y pequeñas industrias que necesitan organizar pedidos, asignar responsables, controlar fechas de entrega y consultar el avance de cada trabajo.

La especialización inicial no significa que el producto quede limitado permanentemente a ese sector. La intención es validar primero el funcionamiento y la utilidad de OrderFlow en empresas productivas, conocer sus procesos reales y, con esa experiencia, evaluar su adaptación a otros sectores.

**Criterio de producto:** las funcionalidades deben responder a problemas reales del flujo de pedidos de las empresas objetivo. Antes de incorporar módulos grandes —por ejemplo, inventario, compras o planificación avanzada de producción— se deberán validar las necesidades con posibles usuarios y priorizar lo que aporte valor al proceso principal.

