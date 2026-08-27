# ⏱️ Runner Autónomo & Ejecución Programada (`/schedule`)

El mecanismo de automatización de **Internalit** utiliza el programador nativo de **Antigravity CLI** para ejecutar el ciclo de supervisión en segundo plano de manera continua, sin requerir intervención manual ni procesos bloqueantes en primer plano.

---

## 🔬 ¿Cómo Funciona el Schedule?

El comando `/schedule` crea un temporizador o **cron job** en el motor local de Antigravity:

```mermaid
sequenceDiagram
    autonumber
    participant Engine as ⚙️ Antigravity Core
    participant Agent as 🤖 board_orchestrator
    participant Tools as 🛠️ board_manager.js & Git
    
    Engine->>Engine: Cron Trigger (*/5 * * * *)
    Engine->>Agent: Inyecta SYSTEM_MESSAGE con Prompt
    Agent->>Tools: unblock-ready (libera bloqueos)
    Agent->>Tools: ready (sondea tareas con 'agy')
    Agent->>Tools: in-review (sondea PRs aprobados/con correcciones)
    Agent-->>Engine: Reporte conciso y fin del turno
    Engine->>Engine: Reposo total hasta el siguiente pulso (5 min)
```

### 1. Despertar Reactivo (*Reactive Wakeup*)
A diferencia de un script con `while true; sleep 300` que mantiene un proceso ocupado consumiendo memoria y CPU:
* El agente entra en **reposo absoluto** (*idle state*).
* Cuando expira el intervalo del cron (`*/5 * * * *`), el sistema genera un evento de alta prioridad (`MESSAGE_PRIORITY_HIGH`).
* El agente se despierta, procesa las acciones necesarias, entrega el reporte y vuelve a dormir inmediatamente.

### 2. Ejecución Local Directa
Todas las operaciones ocurren directamente en el entorno de desarrollo local del usuario:
* Se accede a las carpetas de los repositorios clonados en el disco.
* Se utiliza la autenticación activa de `gh auth` y las credenciales de Git.
* Se ejecutan los compiladores y linters locales (`tsc`, `vite`, `npm`).

---

## 📝 Prompt Oficial del Schedule

Para activar el runner autónomo de tablero cada 5 minutos:

```text
/schedule */5 * * * * Ejecuta board_orchestrator en start-level-cl/projects/11:
1. Revisa y desbloquea tareas dependientes con 'node .agents/scripts/board_manager.js unblock-ready'.
2. Sondea tareas en '🎯 Ready for Dev' con etiqueta obligatoria 'agy' (y sin 'bloqueada') usando 'node .agents/scripts/board_manager.js ready'.
   - Si hay una tarea: muévela a '⚙️ In Progress', crea la rama Git, activa solo los subagentes requeridos (planner, backend_coder, frontend_coder, pii_auditor, auth_expert), valida compilación con tester (tsc 0 errores), crea el PR y muévela a '🧪 In Review / PR'.
3. Inspecciona los PRs en '🧪 In Review / PR' usando 'node .agents/scripts/board_manager.js in-review':
   - Caso 1 (label 'aprobado'): Valida que mergeable == MERGEABLE y checks en verde, mergea el PR con 'node .agents/scripts/board_manager.js merge-pr <repo> <prNumber>', CIERRA EXPLÍCITAMENTE EL ISSUE en GitHub con 'node .agents/scripts/board_manager.js close-issue <repo> <issueNumber>', mueve la tarjeta a '✅ Done' (la label aprobado NO se retira), y ejecuta 'node .agents/scripts/board_manager.js unblock-ready'.
   - Caso 2 (label 'correcciones'): Extrae comentarios del PR, mueve la tarjeta a '⚙️ In Progress', checkout a la MISMA rama, el coder aplica correcciones, tester revalida (tsc 0 errores), commit y push, RETIRA la label 'correcciones' obligatoriamente con 'node .agents/scripts/board_manager.js remove-label <repo> <prNumber> correcciones', comenta en el PR y mueve la tarjeta a '🧪 In Review / PR'.
   - Caso 3 (sin labels): No hace nada, espera al siguiente sondeo.
4. Respeta todos los casos borde (ambas labels, conflictos de merge, checks fallando, correcciones sin comentarios).
```

---

## 🛠️ Comandos de Gestión del Schedule

| Acción | Herramienta / Comando | Descripción |
| :--- | :--- | :--- |
| **Listar tareas activas** | `manage_task` con `Action: 'list'` | Muestra los temporizadores y crons en ejecución con su `taskId`. |
| **Cancelar temporizador** | `manage_task` con `Action: 'kill'` | Detiene la ejecución periódica del cron. |
| **Ver logs del cron** | `manage_task` con `Action: 'status'` | Muestra el estado del log y la última iteración ejecutada. |
