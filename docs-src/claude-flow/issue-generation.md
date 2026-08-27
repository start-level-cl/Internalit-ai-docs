# 📥 Generación de Issues — `pm-internalit`

Skill de Claude Code que cubre el tramo **aguas arriba** del tablero: convierte un
requerimiento de negocio en issues atómicos, bien especificados y correctamente
encadenados, y los deja en `📥 Backlog`. Es el equivalente del subagente
[`issue_creator`](/subagents/catalog#_12-issue-creator) del roster de Antigravity.

**Nunca** escribe código, crea ramas ni abre PRs. **Nunca** mueve tarjetas a
`🎯 Ready for Dev` — esa transición es exclusiva del humano.

---

## 🔟 Proceso de ingesta

```mermaid
flowchart LR
    A["Requerimiento"] --> B["1. Acotar<br/>(actor RBAC, resultado, PII)"]
    B --> C["2. Descomponer<br/>en issues atómicos"]
    C --> D["3. Matriz de subagentes<br/>(cero desperdicio)"]
    D --> E["4. Redactar<br/>(templates/issue.md)"]
    E --> F["5. Clasificar<br/>(Priority, Size)"]
    F --> G["6. Confirmar con el humano"]
    G --> H["7. Crear issue [validación]"]
    H --> I["8. Crear dev issues<br/>--depends-on validación"]
```

**Atomicidad** — un issue debe: completarse en un PR / una rama · tocar un solo
repo · tener criterios de aceptación verificables (incl. `npx tsc --noEmit`) ·
caber en Size ≤ `L`.

**Orden natural de dependencias:**
`iac → auth/backend → notification-lambda → frontend`.

---

## 🧩 Los dos artefactos por requerimiento

### 1. El issue `[validación]` — control humano

Se crea **primero**, con `templates/validation-issue.md`:

```bash
node .claude/skills/pm-internalit/scripts/board_pm.js create-validation \
  --repo Internalit-serviceClient-backend \
  --title "[validación] Exponer consentimientos del cliente" \
  --body-file /tmp/validacion.md --priority P1
```

- Label `validacion`. El comando **rechaza `agy`**.
- Queda en `📥 Backlog`, devuelve `<repo>#<Nval>`.
- Cuerpo: requerimiento entendido · tabla de dev issues · supuestos y decisiones
  de alcance · **riesgos sensibles** · instrucción explícita al humano
  ("si apruebas: cierra este issue y mueve #X, #Y a Ready for Dev").

### 2. Las dev issues `agy` — encadenadas

```bash
node .claude/skills/pm-internalit/scripts/board_pm.js create \
  --repo Internalit-serviceClient-backend \
  --title "[backend] Exponer GET /api/v1/clients/:id/consents" \
  --body-file /tmp/issue-01.md \
  --labels agy,area:backend,pii \
  --priority P1 --size M \
  --depends-on Internalit-serviceClient-backend#<Nval>
```

- El comando **fuerza `agy`**, exige la sección `## 🤖 Subagentes Requeridos`
  (contrato que parsea `board_orchestrator`), y **aborta si el cuerpo declara
  `Depende de: #N` sin pasar `--depends-on`**.
- `--depends-on` acepta **varias refs separadas por coma** (`#<Nval>,iac#<Niac>`):
  crea una dependencia nativa de GitHub por cada una y aplica la label `bloqueada`.

> [!IMPORTANT]
> Toda dev issue nace `bloqueada` con dependencia del issue de validación. Así
> `board_orchestrator` **no la toca** aunque alguien la mueva a `Ready for Dev`
> por error, hasta que el humano cierre la validación y `board_pm.js unblock`
> retire la label.

---

## 🧠 Fidelidad al conocimiento de los subagentes

Las secciones `## 🤖 Subagentes Requeridos`, `## 🧠 Skills Aplicables` y
`## 🔍 Notas Técnicas` de cada issue se redactan con
`references/agy-knowledge.md` — una destilación de los 12 `SKILL.md` del roster
de Antigravity: misión de cada subagente, repos que toca, reglas no negociables
(p. ej. `pii_auditor`: nada de PII en el JWT, presigned S3 ≤ 15 min;
`backend_coder`: `{success,data,error}`, queries parametrizadas, runtime dual;
`auth_expert`: RBAC de 4 roles, login de tiempo constante) y los *gotchas* del
repo.

Reglas de activación (extracto):

| Situación | Subagentes |
| :--- | :--- |
| Backend / REST API | `backend_coder`, `tester`, `git_manager` |
| Frontend / React | `frontend_coder`, `tester`, `git_manager` |
| Datos personales / clientes | + `pii_auditor` **(obligatorio)** + label `pii` |
| Infra CDK / IaC | `api_manager`, `tester`, `git_manager` |
| Auth / JWT / SigV4 | `auth_expert`, `backend_coder`, `tester`, `git_manager` |
| ≥ 5 pasos o deps cruzadas | + `planner` |
| Cambia contrato `/api/v1/*` o `/auth/*` | + `api_documenter` |

---

## 🔓 Desbloqueo y cierre del ciclo

```bash
# El humano cierra el issue [validación], luego:
node .claude/skills/pm-internalit/scripts/board_pm.js unblock
#  → retira `bloqueada` de las dev issues cuyas dependencias ya están todas cerradas
```

Las dev issues que además dependían de otra dev issue siguen `bloqueada` hasta que
esa llegue a `✅ Done` (lo resuelve `board_manager.js unblock-ready` en el ciclo de
Antigravity — ver [Ciclo de Vida & Estados](/orchestrator/lifecycle)).

---

## 📊 Reportes de avance

```bash
node .claude/skills/pm-internalit/scripts/board_pm.js report --stale-days 7
```

Cubre distribución por columna, trabajo en vuelo con estado de PR, tarjetas con
`correcciones` pendientes, estancadas, `Ready for Dev` sin `agy` (trabajo humano)
y backlog sin Priority/Size. Señales de lectura:

- Acumulación en `🧪 In Review / PR` → `pr-review-loop` no está corriendo, o hay
  PRs en el circuit breaker.
- Issues `[validación]` abiertos en `📥 Backlog` → falta la aprobación humana.
