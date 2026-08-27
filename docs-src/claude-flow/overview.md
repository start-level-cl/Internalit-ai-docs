# 🟠 Flujo Claude Code — Extremos del Pipeline

El ecosistema de **Internalit** corre sobre **dos runtimes de agentes** que se
reparten el pipeline. No compiten: cubren tramos distintos.

| Runtime | Tramo | Qué hace |
| :--- | :--- | :--- |
| **Antigravity** (`board_orchestrator` + 12 subagentes, `.agents/`) | **Desarrollo** | Toma issues en `🎯 Ready for Dev`, despacha coders, valida con `tester`, abre el PR, reacciona a las labels de revisión. Ver [Arquitectura Global](/architecture/overview). |
| **Claude Code** (`.claude/skills/`, `.claude/agents/`) | **Los dos extremos** | (1) Convierte requerimientos en issues bien especificados en `📥 Backlog`. (2) Revisa cada PR de forma autónoma y emite la señal de merge o rework. |

```mermaid
flowchart TB
    Req["📝 Requerimiento"]

    subgraph CC1["💻 Claude Code — Ingesta"]
        PM["skill pm-internalit<br/>+ board_pm.js"]
    end

    subgraph GH["☁️ GitHub Projects v2 (Project 11)"]
        Val["Issue [validación]<br/>label validacion · SIN agy<br/>📥 Backlog"]
        Dev["Dev issues<br/>label agy · bloqueada<br/>📥 Backlog"]
        Ready["🎯 Ready for Dev"]
        Review["🧪 In Review / PR"]
        Done["✅ Done"]
    end

    subgraph AG["🌌 Antigravity"]
        BO["board_orchestrator<br/>+ 12 subagentes"]
    end

    subgraph CC2["💻 Claude Code — Revisión"]
        Loop["skill pr-review-loop<br/>+ subagente pr_reviewer<br/>(/loop cada 15 min)"]
    end

    Req --> PM
    PM --> Val
    PM --> Dev
    Val -. "humano cierra + aprueba" .-> Ready
    Dev -. "humano mueve<br/>(board_pm.js unblock quita 'bloqueada')" .-> Ready
    Ready --> BO
    BO --> Review
    Review --> Loop
    Loop -- "APROBAR → label 'aprobado'" --> BO
    Loop -- "SOLICITAR CAMBIOS → label 'correcciones'" --> BO
    BO -- "merge + close issue" --> Done
```

---

## 🛤️ Los dos carriles

Cada requerimiento se descompone en **dos carriles paralelos**:

### Carril humano — un issue `[validación]`

- Label `validacion`. **Nunca `agy`** → `board_orchestrator` lo ignora.
- Queda en `📥 Backlog`. Contiene: el requerimiento como lo entendió el PM, la
  tabla de dev issues que se crearán, los supuestos de alcance y los **riesgos
  sensibles** detectados (auth/RBAC, PII Ley 21.719, migraciones, IaC destructivo,
  secretos).
- **Es el único punto de interacción humana de todo el flujo.** El humano lo
  cierra para aprobar el requerimiento y mueve las dev issues a `🎯 Ready for Dev`.

### Carril AGY — las dev issues autónomas

- Label `agy` + `bloqueada`, con **dependencia nativa de GitHub** del issue de
  validación (y de otras dev issues si el orden lo exige).
- Al cerrarse el issue de validación, `board_pm.js unblock` retira `bloqueada`.
- A partir de ahí: desarrollo (Antigravity) → PR → **revisión autónoma
  (`pr-review-loop`)** → merge. Sin humano.

> [!IMPORTANT]
> El humano **no revisa PRs**. Su esfuerzo de control se concentra en el issue
> `[validación]`, antes de que se escriba una línea de código. `pr_reviewer`
> aprueba o rechaza cada PR por su cuenta (ver
> [Revisión Autónoma de PRs](/claude-flow/pr-review)).

---

## 📂 Dónde vive

Workspace Claude Code: `\\wsl.localhost\Ubuntu\home\joytan\inspytech\internalit`
(no es un repo git; agrupa los 5 repos de servicio).

```
internalit/
└── .claude/
    ├── agents/
    │   └── pr_reviewer.md              # subagente revisor (solo lectura)
    └── skills/
        ├── pm-internalit/
        │   ├── SKILL.md                # ingesta de requerimientos + reportes
        │   ├── scripts/board_pm.js     # CLI del tramo aguas arriba
        │   ├── templates/
        │   │   ├── issue.md
        │   │   └── validation-issue.md
        │   ├── references/agy-knowledge.md   # los 12 subagentes destilados
        │   └── ORCHESTRATOR-CONTRACT.md
        └── pr-review-loop/
            ├── SKILL.md                # driver de una iteración del loop
            ├── pr_reviewer-rubric.md   # criterios de revisión
            └── reviewed-state.json     # dedup por SHA de commit
```

`board_pm.js` comparte tablero, IDs y contrato de labels con
[`board_manager.js`](/tooling/board-manager); cubre solo el tramo
requerimiento → `📥 Backlog` y las señales de revisión, nunca transiciona
tarjetas de desarrollo.
