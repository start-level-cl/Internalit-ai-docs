# ⚙️ Guía Práctica: Cómo Replicar este Ecosistema desde Cero

Esta guía describe paso a paso cómo montar exactamente este flujo autónomo de desarrollo en cualquier nueva organización o proyecto de GitHub.

---

## 📋 Requisitos Previos

1. **GitHub CLI (`gh`)** instalado y autenticado con scopes de `repo` y `project`:
   ```bash
   gh auth login -s project,repo
   ```
2. **Node.js 18+** instalado localmente.
3. **Antigravity CLI / IDE** configurado en el workspace.

---

## 🛠️ Paso 1: Configurar el GitHub Project v2

1. **Crear el Proyecto en la Organización:**
   ```bash
   gh project create --owner <org> --title "My Autonomous Board"
   ```
2. **Configurar las 5 Columnas de Estado en el campo `Status`:**
   - `📥 Backlog` (Color: `GRAY`)
   - `🎯 Ready for Dev` (Color: `BLUE`)
   - `⚙️ In Progress` (Color: `YELLOW`)
   - `🧪 In Review / PR` (Color: `PURPLE`)
   - `✅ Done` (Color: `GREEN`)
3. **Obtener los IDs con GraphQL:**
   Obtén el `projectId`, el `statusFieldId` y los `optionId` de cada columna usando `gh api graphql`.

---

## 📁 Paso 2: Crear la Estructura `.agents/` en el Workspace

Crea la siguiente estructura en la raíz de tu proyecto:

```
my-project/
└── .agents/
    ├── prompts/
    │   ├── board_orchestrator.md
    │   ├── backend_coder.md
    │   ├── frontend_coder.md
    │   ├── tester.md
    │   ├── git_manager.md
    │   └── pii_auditor.md
    ├── skills/
    │   ├── board_orchestrator/
    │   │   └── SKILL.md
    │   └── backend_coder/
    │       └── SKILL.md
    ├── scripts/
    │   └── board_manager.js
    └── subagents.json
```

---

## 📜 Paso 3: Configurar `board_manager.js`

Copia el script [`board_manager.js`](file:///C:/Users/joyta/OneDrive/Desktop/inspytech/Internalit/.agents/scripts/board_manager.js) en `.agents/scripts/` y actualiza la sección `CONFIG`:

```javascript
const CONFIG = {
  org: '<tu-organizacion>',
  projectNumber: <numero-de-proyecto>,
  projectId: '<project-id>',
  statusFieldId: '<status-field-id>',
  targetLabel: 'agy',
  blockedLabel: 'bloqueada',
  statusOptions: {
    'backlog': '<option-id-backlog>',
    'ready_for_dev': '<option-id-ready>',
    'in_progress': '<option-id-in-progress>',
    'in_review': '<option-id-in-review>',
    'done': '<option-id-done>'
  }
};
```

---

## 🤖 Paso 4: Crear los Issues con Etiqueta `agy`

Crea issues en GitHub utilizando la plantilla oficial:

```markdown
## 📋 Contexto
Descripción del problema o requerimiento.

## 🎯 Objetivo
Resultado esperado al completar la tarea.

## 📦 Alcance
- **Repo:** mi-repo-backend
- **Área:** backend
- **Depende de:** ninguna
- **Bloquea a:** ninguna

## 🤖 Subagentes Requeridos
- [x] backend_coder
- [x] tester
- [x] git_manager

## 🔨 Checklist de Implementación
- [ ] Tarea 1
- [ ] Tarea 2

## ✅ Criterios de Aceptación
- [ ] npx tsc --noEmit sin errores
```

> [!IMPORTANT]
> **No olvides asignar la etiqueta `agy`** al crear o mover el issue a `🎯 Ready for Dev`.

---

## 🚀 Paso 5: Iniciar el Runner Autónomo (`/schedule`)

En la consola de chat de Antigravity, ejecuta:

```text
/schedule */5 * * * * Ejecuta board_orchestrator en tu-org/projects/N:
1. Revisa y desbloquea tareas dependientes con 'node .agents/scripts/board_manager.js unblock-ready'.
2. Sondea tareas en '🎯 Ready for Dev' con etiqueta obligatoria 'agy' (y sin 'bloqueada') usando 'node .agents/scripts/board_manager.js ready'.
   - Si hay una tarea: muévela a '⚙️ In Progress', crea la rama Git, activa solo los subagentes requeridos, valida compilación con tester (tsc 0 errores), crea el PR y muévela a '🧪 In Review / PR'.
3. Inspecciona los PRs en '🧪 In Review / PR' usando 'node .agents/scripts/board_manager.js in-review':
   - Caso 1 (label 'aprobado'): Valida que mergeable == MERGEABLE y checks en verde, mergea el PR con 'node .agents/scripts/board_manager.js merge-pr <repo> <prNumber>', CIERRA EXPLÍCITAMENTE EL ISSUE en GitHub con 'node .agents/scripts/board_manager.js close-issue <repo> <issueNumber>', mueve la tarjeta a '✅ Done' (la label aprobado NO se retira), y ejecuta 'node .agents/scripts/board_manager.js unblock-ready'.
   - Caso 2 (label 'correcciones'): Extrae comentarios del PR, mueve la tarjeta a '⚙️ In Progress', checkout a la MISMA rama, el coder aplica correcciones, tester revalida (tsc 0 errores), commit y push, RETIRA la label 'correcciones' obligatoriamente con 'node .agents/scripts/board_manager.js remove-label <repo> <prNumber> correcciones', comenta en el PR y mueve la tarjeta a '🧪 In Review / PR'.
   - Caso 3 (sin labels): No hace nada, espera al siguiente sondeo.
4. Respeta todos los casos borde (ambas labels, conflictos de merge, checks fallando, correcciones sin comentarios).
```

---

## 🎯 Paso 6: Revisión y Aprobación en GitHub

1. Cuando el agente complete el código y abra el Pull Request, la tarjeta aparecerá en `🧪 In Review / PR`.
2. Como revisor, inspecciona el PR en GitHub:
   - **Para aprobar:** Añade la label **`aprobado`**. En el siguiente ciclo, el agente lo mergeará, cerrará el issue y pasará la tarjeta a `✅ Done`.
   - **Para solicitar cambios:** Escribe comentarios con las observaciones y añade la label **`correcciones`**. En el siguiente ciclo, el agente aplicará los ajustes en la misma rama, retirará la label y actualizará el PR.
