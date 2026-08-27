# 🤖 Revisión Autónoma de PRs — `pr-review-loop`

Skill de Claude Code que revisa **cada Pull Request del flujo AGY** sin
intervención humana y emite la señal que consume `board_orchestrator`. Es la
implementación operativa del subagente `pr_reviewer`.

- **Skill:** `.claude/skills/pr-review-loop/SKILL.md` — driver de **una** iteración.
- **Subagente:** `.claude/agents/pr_reviewer.md` — revisor, solo lectura
  (`Read`, `Grep`, `Glob`).
- **Rúbrica:** `.claude/skills/pr-review-loop/pr_reviewer-rubric.md` — criterios
  y formato de salida.
- **Ejecución:** `/loop 15m /pr-review-loop` en una sesión de Claude Code. El
  bucle lo da `/loop`; el skill no implementa `sleep` ni se re-invoca.

> [!IMPORTANT]
> **Autonomía total.** No hay fase `gated`. `pr_reviewer` aprueba o rechaza cada
> PR según la calidad del trabajo. El humano ya validó el *requerimiento* en el
> issue `[validación]` (ver [Generación de Issues](/claude-flow/issue-generation))
> y no toca los PRs.

---

## 🔄 Una iteración

```mermaid
flowchart TD
    S1["1. board_pm.js report --json<br/>filtra: In Review + agy + PR abierto + sin 'aprobado'"]
    S2{"2. ¿SHA de cabeza ==<br/>reviewed-state.json?"}
    S3{"3. ¿≥ 3 comentarios<br/>'### Correcciones solicitadas'?"}
    S4["4. gh pr diff (trunca a ~1500 líneas)"]
    S5["5. Aplica pr_reviewer-rubric.md<br/>(Read/Grep/Glob sobre el repo)"]
    S6["6. Guarda review en reviews/"]
    S7["7. Traduce veredicto → señal"]
    S8["8. Persiste reviewed-state.json"]

    S1 --> S2
    S2 -- "igual → saltar" --> S8
    S2 -- "distinto (stale)" --> S3
    S3 -- "sí → circuit breaker:<br/>comenta, quita 'correcciones', escala" --> S8
    S3 -- "no" --> S4
    S4 --> S5 --> S6 --> S7 --> S8
```

**Deduplicación por commit** — `reviewed-state.json` mapea `<repo>#<pr>` →
`headRefOid`. Si el commit no cambió desde la última revisión, se salta: no se
re-revisa lo mismo.

**Circuit breaker** — al **tercer** ciclo de rework sobre el mismo PR, `pr_reviewer`
para: comenta que el issue probablemente está mal especificado, retira
`correcciones` y **escala a un humano**. Tres vueltas sin converger no es un
problema de código, es un problema de alcance.

---

## 📋 Criterios de revisión (rúbrica), por prioridad

1. **Correctitud** — lógica invertida, nulos sin comprobar, bordes, `async` sin
   `await`, promesas sin capturar, errores tragados, `as` que oculta un bug.
2. **Seguridad y aislamiento de datos**
   - **Row-scoping RBAC:** un `CLIENTE` solo ve filas de su `req.user.clientId`.
     El fallo más grave posible en la plataforma. Verificar en **cada** query.
   - SQL parametrizado (`$1, $2`), nunca interpolación.
   - PII (Ley N° 21.719): `rut_tax_id`, `contact_phone`, `address`, `email` — no
     exponer a quien no corresponde, no loguear, nunca en el JWT.
   - Secretos fuera del código. No enumeración en login/recuperación. Presigned
     S3 ≤ 15 min.
3. **Contratos entre servicios** — JWT (auth firma / backend verifica), envelopes
   SQS duales, formas de respuesta (`{success,data,error}` vs `{message}`),
   notificaciones best-effort.
4. **Convenciones del repo** — `Error` con `.statusCode`, `strict: true`, rutas en
   `src/routes/*.ts`, gotchas de `CLAUDE.md`.

### Escrutinio estricto (sin bloqueo)

Si el diff toca `authenticateJWT` / `requireRoles` / `req.user.clientId`, PII,
`init-schema.sql` o DDL, `removalPolicy` / RDS, o secretos: **ante cualquier duda
→ `SOLICITAR CAMBIOS`**. Nunca aprobar en el límite. Sigue decidiendo sin esperar
a un humano; el sesgo es al rechazo. El riesgo residual se acepta a cambio de no
tener humano en el loop de PRs.

---

## 📤 Formato de salida y traducción a señal

`pr_reviewer` responde **exactamente**:

```markdown
## Veredicto
APROBAR | APROBAR CON COMENTARIOS | SOLICITAR CAMBIOS

## Hallazgos
- **[ALTA|MEDIA|BAJA]** `archivo:linea` — qué falla y por qué importa.

## Resumen
Dos frases como máximo.
```

| Veredicto | Acción del loop | Label en el PR |
| :--- | :--- | :--- |
| `APROBAR` / `APROBAR CON COMENTARIOS` | `gh pr comment` + `board_pm.js approve <repo> <pr>` | `aprobado` |
| `SOLICITAR CAMBIOS` | `board_pm.js request-changes <repo> <pr> --body-file <f>` | `correcciones` |
| no parseable | comenta la salida cruda, **sin** label | — |

A partir de ahí actúa la
[Máquina de Revisión por Labels](/orchestrator/pr-reviews) de `board_orchestrator`:
`aprobado` → merge + cierre de issue + `unblock-ready`; `correcciones` → rework en
la misma rama + retiro obligatorio de la label.

`board_pm.js` valida la procedencia (`requireTrackedPr`): un PR sin tarjeta en el
tablero, o cuya tarjeta no tiene `agy`, es rechazado — las señales solo aplican al
flujo AGY.

---

## ⚙️ Antecedente

Existió una implementación equivalente en PowerShell
(`~/.internalit-pm/review-prs.ps1` + tarea de Windows *"Internalit - Review
automatica de PRs"*, `claude -p` headless). Queda **deshabilitada**: no debe
correr en paralelo con el `/loop` o emitiría señales duplicadas sobre el mismo PR.
