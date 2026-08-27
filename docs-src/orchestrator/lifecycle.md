# 🎯 Ciclo de Vida del Tablero & Estados (Project 11)

El orquestador de tablero interactúa con el proyecto **GitHub Projects v2** de la organización `start-level-cl` mediante la API GraphQL de GitHub, controlando de manera precisa las transiciones de estado de cada issue desde su concepción hasta su cierre.

---

## 🗂️ Estructura y Columnas Oficiales

El tablero oficial es [**start-level-cl/projects/11**](https://github.com/orgs/start-level-cl/projects/11) (Project ID: `PVT_kwDOEF7omc4BhpdO`).  
El campo de estado es `Status` (Field ID: `PVTSSF_lADOEF7omc4BhpdOzhgkbkc`).

| Columna | Option ID | Color | Propósito y Responsabilidad |
| :--- | :--- | :--- | :--- |
| **`📥 Backlog`** | `1413dcf4` | `GRAY` | Bandeja de entrada de requerimientos y tareas pendientes de priorización. |
| **`🎯 Ready for Dev`** | `78e7b060` | `BLUE` | Tareas refinadas y listas para desarrollo. El agente toma solo las que tienen label `agy` y no están `bloqueada`. |
| **`⚙️ In Progress`** | `88e17890` | `YELLOW` | Tarjeta en desarrollo activo por el agente o subagente asignado. |
| **`🧪 In Review / PR`** | `341c5c96` | `PURPLE` | Pull Request abierto con validación de compilación aprobada, en espera de revisión humana. |
| **`✅ Done`** | `cc30d301` | `GREEN` | PR mergeado, Issue de GitHub cerrado explícitamente y dependencias desbloqueadas. |

---

## 🔄 Diagrama del Ciclo de Vida

```mermaid
stateDiagram-v2
    [*] --> Backlog: Creación de Issue
    Backlog --> ReadyForDev: Priorización & Refinamiento
    
    ReadyForDev --> InProgress: Sondeo 'board_manager.js ready'<br/>(Detecta label 'agy' sin 'bloqueada')
    note right of InProgress
      1. Crea rama Git: feat/issue-<n>-<slug>
      2. Despacha subagentes selectivos
      3. Ejecuta tester (tsc 0 errores)
      4. Git Manager abre Pull Request
    end note
    
    InProgress --> InReview: PR Creado exitosamente
    
    InReview --> InProgress: Humano añade label [correcciones]<br/>(Rework en MISMA rama)
    
    InReview --> Done: Humano añade label [aprobado]
    note right of Done
      1. Mergear PR en GitHub
      2. Cerrar Issue explícitamente
      3. Ejecutar 'unblock-ready'
    end note
    
    Done --> [*]
```

---

## 🏷️ Regla de Filtrado Estricto: Etiqueta `agy`

Para permitir la coexistencia pacífica entre **desarrolladores humanos** y **agentes autónomos** en el mismo tablero:

1. **Gate Exclusivo:** El orquestador solo lee tarjetas en `🎯 Ready for Dev` que contengan la etiqueta `agy` (o `AGY`).
2. **Tareas Humanas:** Cualquier tarjeta sin la etiqueta `agy` se considera explícitamente reservada para desarrolladores humanos y es completamente ignorada por el agente.
3. **Draft Issues:** Si la tarjeta es un draft issue, el script inspecciona el título y cuerpo buscando prefijos como `[agy]` o tags `#agy`.

---

## 🔓 Gestión de Dependencias & Tareas Bloqueadas (`bloqueada`)

Cuando una tarea requiere que otra se complete previamente (por ejemplo, frontend dependiendo de un nuevo endpoint de backend):

1. **Marcado Inicial:** La tarjeta dependiente se coloca en `Ready for Dev` pero con la etiqueta **`bloqueada`** y en su descripción se indica:
   ```markdown
   ## 📦 Alcance
   - **Depende de:** [test][backend] Endpoint GET /api/v1/ping
   ```
2. **Omitida por el Orquestador:** `board_manager.js ready` filtra y descarta cualquier tarea con label `bloqueada`.
3. **Desbloqueo Automático (`unblock-ready`):**
   * Cada vez que una tarjeta pasa a `✅ Done` o en cada iteración del sondeo, se ejecuta `node .agents/scripts/board_manager.js unblock-ready`.
   * El script busca si la tarea bloqueante ya se encuentra en `✅ Done` o cerrada.
   * Si está resuelta: **remueve la etiqueta `bloqueada`**, añade un comentario de notificación en el issue y la tarjeta queda habilitada de inmediato para ser desarrollada.

---

## 🔒 Cierre Explícito de Issues al Pasar a Done

GitHub no cierra automáticamente los issues vinculados mediante palabras clave (`Closes #X`) si el Pull Request se mergea hacia una rama secundaria como `develop` en lugar de la rama por defecto.

Por esta razón, el orquestador implementa la **regla de cierre explícito**:
```bash
# Ejecutado inmediatamente tras el merge del PR:
node .agents/scripts/board_manager.js close-issue <repoWithOwner> <issueNumber>
```
Esto garantiza que tanto el issue como la tarjeta del tablero queden en estado `CLOSED` / `✅ Done` con trazabilidad completa.
