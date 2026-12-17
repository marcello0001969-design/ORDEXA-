---
name: git-release
description: Prepara commits semánticos, actualiza la documentación técnica y organiza versiones limpias para el portafolio de OrderFlow en Git.
---

# Flujo de Versionado y Commits (OrderFlow)

Cuando el usuario pida guardar avances, preparar una versión o hacer commit:

1. **Verificación previa:** Ejecuta la checklist de `ui-qa-check` para asegurar que no haya errores ni incumplimientos del glosario (D15).
2. **Sincronización de documentación (D22.7):** Verifica si los cambios afectan la estructura de carpetas, credenciales o reglas en `README.md` o `docs/registro-decisiones.md` y actualízalos si es necesario.
3. **Estructura de Commits Semánticos:** Redacta mensajes claros en español siguiendo Conventional Commits:
   - `feat:` Nueva funcionalidad (ej. `feat: implementar acceso rápido por usuario corto y roles Administrador/Coordinador`)
   - `fix:` Corrección de errores (ej. `fix: evitar que el menú de estados se corte en la última fila`)
   - `refactor:` Mejora de arquitectura sin cambiar comportamiento (ej. `refactor: separar validaciones en validators.js`)
   - `style:` Cambios de CSS, variables en `tokens.css` o formato visual.
   - `docs:` Actualización de `README.md` o `registro-decisiones.md`.