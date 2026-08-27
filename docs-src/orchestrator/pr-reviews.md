# 🚦 Máquina de Estados de Revisión de PRs (Labels)

El protocolo de revisión de Pull Requests desacopla completamente al desarrollador/revisor humano del agente, utilizando **etiquetas en el Pull Request** (`aprobado` y `correcciones`) como señal de control determinista.

> [!NOTE]
> En el flujo actual quien asigna `aprobado` / `correcciones` **no es un humano**,
> es el subagente `pr_reviewer` corriendo en un bucle de Claude Code (`/loop 15m
> /pr-review-loop`). El control humano se hizo antes, en el issue `[validación]`
> del requerimiento. Esta máquina de estados —la parte que consume `board_orchestrator`—
> es idéntica. Ver [Revisión Autónoma de PRs](/claude-flow/pr-review).

---

## 🧭 Detección de Estado de Revisión

En cada ciclo de sondeo, el orquestador consulta los Pull Requests asociados a las tarjetas en `🧪 In Review / PR`:

```bash
gh pr view <n> --repo start-level-cl/<repo> --json labels --jq '[.labels[].name]'
```

El array devuelto define el comportamiento exacto del sistema:

| Array de Labels | Veredicto | Acción del Orquestador |
| :--- | :--- | :--- |
| `["aprobado"]` | **Caso 1 — Aprobado** | Validar checks de CI ➔ Mergear PR ➔ Cerrar Issue ➔ Desbloquear dependencias ➔ `✅ Done`. |
| `["correcciones"]` | **Caso 2 — Requiere Rework** | Leer feedback ➔ Checkout MISMA rama ➔ Coder aplica cambios ➔ Tester revalida ➔ Push ➔ **Retirar label** ➔ Comentar ➔ `🧪 In Review`. |
| `[]` (Sin labels) | **Caso 3 — En Espera** | Esperar pacíficamente al siguiente sondeo. No realiza ninguna acción. |

---

## 📋 Los Tres Casos Detallados

### ✅ Caso 1 — Label `aprobado`

El revisor humano (o un revisor automatizado) ha validado los cambios y asignó la etiqueta `aprobado`.

```mermaid
sequenceDiagram
    autonumber
    actor Revisor as 👤 Revisor Humano
    participant Board as 📊 Project 11
    participant Agent as 🤖 board_orchestrator
    participant Repo as 📦 GitHub Repo
    
    Revisor->>Repo: Asigna label [aprobado]
    Agent->>Board: Sondeo 'board_manager.js in-review'
    Agent->>Repo: 'inspect-pr' (detecta 'aprobado' + checks verdes)
    Agent->>Repo: 'merge-pr' (gh pr merge)
    Agent->>Repo: 'close-issue' (gh issue close)
    Agent->>Board: 'set-status done'
    Agent->>Board: 'unblock-ready' (libera dependencias)
    Note over Repo: La label [aprobado] se mantiene como registro
```

1. **Validación de Integridad:** Se verifica que `mergeable == "MERGEABLE"` y que los checks de CI (`statusCheckRollup`) no presenten fallos.
2. **Merge del Pull Request:**
   ```bash
   node .agents/scripts/board_manager.js merge-pr start-level-cl/<repo> <prNumber>
   ```
3. **Cierre Explícito del Issue:**
   ```bash
   node .agents/scripts/board_manager.js close-issue start-level-cl/<repo> <issueNumber>
   ```
4. **Transición a Done:** La tarjeta pasa a `✅ Done`.
5. **Permanencia de Label:** La label `aprobado` **no se retira**: queda como registro histórico.

---

### 🔴 Caso 2 — Label `correcciones` (Rework en la Misma Rama)

El revisor solicita ajustes técnicos mediante comentarios en el PR y añade la etiqueta `correcciones`.

```mermaid
sequenceDiagram
    autonumber
    actor Revisor as 👤 Revisor Humano
    participant Board as 📊 Project 11
    participant Agent as 🤖 board_orchestrator
    participant Repo as 📦 GitHub Repo
    
    Revisor->>Repo: Comenta observaciones + asigna label [correcciones]
    Agent->>Repo: 'inspect-pr' (extrae comentarios y headRefName)
    Agent->>Board: 'set-status in_progress'
    Agent->>Repo: git checkout <headRefName> (MISMA rama)
    Agent->>Agent: Subagente (Coder) aplica cambios solicitados
    Agent->>Agent: Tester valida compilación (tsc 0 errores)
    Agent->>Repo: git commit + git push
    Agent->>Repo: 'remove-label correcciones' (Obligatorio)
    Agent->>Repo: Comenta en PR lo resuelto
    Agent->>Board: 'set-status in_review'
```

#### ¿Por qué el Caso 2 termina retirando la label `correcciones`?
> [!IMPORTANT]
> Si la etiqueta `correcciones` se mantuviera tras el push, el siguiente ciclo de sondeo (5 minutos después) volvería a leer la etiqueta y rehecería el trabajo infinitamente.
> 
> Al retirarla mediante `gh pr edit <n> --remove-label correcciones`, el PR pasa automáticamente al **Caso 3 (Sin labels)**, que es el estado correcto para un PR con commits nuevos a la espera de una nueva revisión.

---

### ⏳ Caso 3 — Sin Labels de Revisión (`[]`)

* Estado inicial de un PR recién abierto o estado de retorno tras aplicar un rework.
* **Comportamiento:** El agente no realiza ninguna acción y entra en reposo hasta el próximo sondeo.

---

## ⚠️ Matriz de Manejo de Casos Borde

| Situación | Comportamiento del Orquestador |
| :--- | :--- |
| **Ambas labels a la vez (`aprobado` + `correcciones`)** | Estado inválido. El agente no actúa y notifica en el chat o PR la inconsistencia. |
| **`aprobado` + conflictos de merge** | No mergea. Deja un comentario en el PR alertando el conflicto y retira la label `aprobado`. |
| **`aprobado` + checks de CI en rojo** | No mergea. Reporta la falla del pipeline y espera la resolución de los tests. |
| **`correcciones` sin comentarios en el PR** | Deja un comentario en el PR solicitando los detalles de las correcciones requeridas. No adivina. |
| **Label en un PR sin tarjeta en el tablero** | Se ignora por completo (no pertenece al flujo gestionado por AGY). |
| **Label retirada a mitad del rework** | Termina el ciclo en curso de forma segura sin reiniciar ni dejar ramas inconsistentes. |
