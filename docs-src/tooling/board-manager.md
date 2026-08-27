# 🛠️ Herramienta CLI: `board_manager.js`

El script [`board_manager.js`](file:///C:/Users/joyta/OneDrive/Desktop/inspytech/Internalit/.agents/scripts/board_manager.js) es la herramienta central escrita en Node.js que encapsula todas las operaciones de bajo nivel con la API GraphQL de GitHub Projects v2 y el GitHub CLI (`gh`).

---

## 📦 Configuración del Script

```javascript
const CONFIG = {
  org: 'start-level-cl',
  projectNumber: 11,
  projectId: 'PVT_kwDOEF7omc4BhpdO',
  statusFieldId: 'PVTSSF_lADOEF7omc4BhpdOzhgkbkc',
  targetLabel: 'agy',
  blockedLabel: 'bloqueada',
  statusOptions: {
    'backlog': '1413dcf4',
    'ready_for_dev': '78e7b060',
    'in_progress': '88e17890',
    'in_review': '341c5c96',
    'done': 'cc30d301'
  }
};
```

---

## 💻 Comandos CLI Disponibles

### 1. Consultar Tareas Listas para Desarrollo
```bash
node .agents/scripts/board_manager.js ready
```
* **Filtro:** Tareas en columna `🎯 Ready for Dev` que contengan la etiqueta `agy` y **NO** tengan la etiqueta `bloqueada`.
* **Retorna:** JSON con las tarjetas listas para ser tomadas.

### 2. Desbloquear Tareas Dependientes
```bash
node .agents/scripts/board_manager.js unblock-ready
```
* **Función:** Inspecciona todas las tarjetas con etiqueta `bloqueada`. Si la tarea bloqueante indicada en el cuerpo (`- **Depende de:** ...`) ya fue completada en `✅ Done` o cerrada, retira la etiqueta `bloqueada` en GitHub y deja un comentario de desbloqueo.

### 3. Consultar PRs en Revisión
```bash
node .agents/scripts/board_manager.js in-review
```
* **Retorna:** Todas las tarjetas actualmente posicionadas en la columna `🧪 In Review / PR`.

### 4. Inspeccionar Estado de Revisión de un PR
```bash
node .agents/scripts/board_manager.js inspect-pr <repoWithOwner> <prNumber>
```
* **Ejemplo:** `node .agents/scripts/board_manager.js inspect-pr start-level-cl/Internalit-serviceClient-backend 4`
* **Retorna:** JSON detallado con:
  - `decision`: `"APROBADO"` | `"CORRECCIONES"` | `"UNREVIEWED"` | `"INVALID_BOTH_LABELS"`
  - `mergeable`: `"MERGEABLE"` | `"CONFLICTING"`
  - `comments`: Comentarios de feedback para aplicar el rework.
  - `statusCheckRollup`: Estado de los checks del CI.
  - `headRefName`: Nombre de la rama para checkout inmediato.

### 5. Mergear Pull Request Aprobado
```bash
node .agents/scripts/board_manager.js merge-pr <repoWithOwner> <prNumber>
```
* **Ejemplo:** `node .agents/scripts/board_manager.js merge-pr start-level-cl/Internalit-serviceClient-backend 4`
* **Acción:** Ejecuta `gh pr merge <prNumber> --repo <repoWithOwner> --merge`.

### 6. Cerrar Explícitamente un Issue Completado
```bash
node .agents/scripts/board_manager.js close-issue <repoWithOwner> <issueNumber>
```
* **Acción:** Cierra el issue en GitHub y añade el comentario de trazabilidad:  
  `"Cerrado automáticamente al completar y mergear en el flujo AGY."`

### 7. Retirar Etiqueta de un PR
```bash
node .agents/scripts/board_manager.js remove-label <repoWithOwner> <prNumber> correcciones
```
* **Acción:** Remueve la etiqueta `correcciones` tras finalizar un rework para devolver el PR al estado `UNREVIEWED` y evitar bucles infinitos.

### 8. Actualizar Estado de una Tarjeta en el Tablero
```bash
node .agents/scripts/board_manager.js set-status <itemId> <backlog|ready_for_dev|in_progress|in_review|done>
```
* **Acción:** Ejecuta la mutación GraphQL `updateProjectV2ItemFieldValue` actualizando el `singleSelectOptionId` del campo `Status`.

---

## 🧬 Código Fuente Esencial de Mutación GraphQL

```javascript
function updateItemStatus(itemId, statusKey) {
  const optionId = CONFIG.statusOptions[statusKey];
  const mutation = `
    mutation($input: UpdateProjectV2ItemFieldValueInput!) {
      updateProjectV2ItemFieldValue(input: $input) {
        projectV2Item {
          id
        }
      }
    }
  `;
  const variables = {
    input: {
      projectId: CONFIG.projectId,
      itemId: itemId,
      fieldId: CONFIG.statusFieldId,
      value: { singleSelectOptionId: optionId }
    }
  };
  return runGql(mutation, variables);
}
```
