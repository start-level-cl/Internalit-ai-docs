# 🏛️ Arquitectura Global de Agentes & Orquestación

El sistema autónomo de **Internalit** implementa un modelo de desarrollo basado en agentes inteligentes desacoplados, donde un orquestador central coordina tareas, despacha especialistas según la naturaleza del cambio, y gestiona el flujo de entrega en GitHub mediante una máquina de estados determinista.

---

## 📐 Diagrama de Arquitectura del Ecosistema

```mermaid
flowchart TB
    subgraph GitHub["☁️ GitHub Ecosystem (start-level-cl)"]
        Board["📊 GitHub Projects v2 (Project 11)<br/>• Backlog<br/>• Ready for Dev<br/>• In Progress<br/>• In Review / PR<br/>• Done"]
        Repos["📦 Repositorios:<br/>• Internalit-serviceClient-backend<br/>• Internalit-serviceClient-frontend<br/>• Internalit-serviceClient-auth<br/>• Internalit-serviceClient-iac<br/>• Internalit-serviceClient-notification-lambda"]
        CI["⚡ GitHub Actions (CI/CD Rollup)"]
    end

    subgraph Runtime["💻 Antigravity AI Engine (Local Runtime)"]
        Schedule["⏱️ /schedule (Cron loop */5 min)<br/>Reactive Wakeup"]
        Orchestrator["🎯 board_orchestrator<br/>(Scripts & Decision Machine)"]
        Script["🛠️ board_manager.js<br/>(GraphQL / REST CLI)"]
    end

    subgraph Subagents["🤖 Catálogo de 12 Subagentes"]
        CoderB["backend_coder<br/>(Express / Serverless / PG)"]
        CoderF["frontend_coder<br/>(React 18 / Vite / Tailwind)"]
        Auth["auth_expert<br/>(JWT / Bcrypt / IAM SigV4)"]
        PII["pii_auditor<br/>(Ley 21.719 Chile)"]
        Tester["tester<br/>(tsc --noEmit / Vite Build)"]
        GitM["git_manager<br/>(Branches / Commits / PRs)"]
        Plan["planner<br/>(RFCs / Desgloses)"]
        Doc["api_documenter<br/>(OpenAPI / Markdown)"]
        OTP["otp_auditor<br/>(SQS / Notificaciones)"]
        Iss["issue_creator<br/>(Estructuración)"]
    end

    Schedule -->|Despierta cada 5 min| Orchestrator
    Orchestrator --> Script
    Script <-->|GraphQL & gh CLI| Board
    Script <-->|Inspect & Merge| Repos

    Orchestrator -->|Despacho Selectivo| Subagents
    Subagents -->|Modifica Código| Repos
    Tester -->|Valida 0 Errores| Repos
    GitM -->|Push & Abre PR| Repos
    CI -->|Status Rollup| Board
```

---

## 🧩 Componentes Principales

### 1. El Orquestador (`board_orchestrator`)
Es el núcleo directivo que supervisa el tablero [**start-level-cl/projects/11**](https://github.com/orgs/start-level-cl/projects/11).
- **Entrada:** Filtra exclusivamente issues en `🎯 Ready for Dev` que tengan la etiqueta `agy` y no estén `bloqueada`.
- **Despacho:** Lee el cuerpo del issue (específicamente la sección `## 🤖 Subagentes Requeridos`) y activa **únicamente** los subagentes necesarios.
- **Salida:** Mueve la tarjeta a `In Review / PR` tras validar que el código compila con 0 errores y abrir el Pull Request.

### 2. Máquina de Estados de Revisión por Labels
Desacopla la intervención humana del agente. Los revisores solo asignan etiquetas en GitHub:
- **`aprobado`**: El agente valida que los checks de CI estén verdes, ejecuta el merge en la rama base (`develop`), cierra explícitamente el issue en GitHub y mueve la tarjeta a `✅ Done`.
- **`correcciones`**: El agente extrae los comentarios del PR, hace checkout a la **misma rama**, aplica las modificaciones, revalida con el `tester`, hace push, **retira la label obligatoriamente** y comenta la resolución en el PR.
- **Sin labels**: El PR queda en espera pacífica hasta la siguiente revisión humana.

### 3. Mecanismo de Dependencias y Desbloqueo Automático
Permite encadenar desarrollos dependientes (por ejemplo, una tarea de frontend que requiere un endpoint nuevo de backend):
- La tarea dependiente se etiqueta con **`bloqueada`** y especifica su prerrequisito en `## 📦 Alcance` (`- **Depende de:** ...`).
- El orquestador **ignora** las tarjetas bloqueadas.
- Cuando la tarea bloqueante se mergea y pasa a `Done`, el script `unblock-ready` retira automáticamente la etiqueta `bloqueada`, añade un comentario informativo y la habilita para desarrollo inmediato en el siguiente sondeo.

### 4. Runtime de Claude Code — los dos extremos del pipeline
`board_orchestrator` (Antigravity) cubre el **desarrollo**. Los dos extremos los opera **Claude Code**:
- **Ingesta** (`skill pm-internalit`): convierte requerimientos en issues atómicos en `📥 Backlog`, y crea por cada requerimiento un issue `[validación]` (label `validacion`, sin `agy`) que es **el único punto de control humano** — las dev issues nacen `bloqueada` dependiendo de él.
- **Revisión** (`skill pr-review-loop` + subagente `pr_reviewer`): revisa el diff de cada PR de forma **autónoma** (`/loop 15m`) y emite la label `aprobado` / `correcciones`. Quien "asigna las etiquetas" de la sección 2 ya no es un humano, es `pr_reviewer`.

Detalle completo en [Flujo Claude Code](/claude-flow/overview).

---

## 🔒 Aislamiento y Filosofía de Diseño

1. **Principio de Mínima Intervención:** El orquestador nunca activa todos los agentes indiscriminadamente. Si una tarea es exclusivamente de backend, no despierta ni a `frontend_coder` ni a `planner`.
2. **Idempotencia y Prevención de Bucles:** Las etiquetas temporales como `correcciones` son removidas inmediatamente tras el push para evitar reprocesamientos infinitos.
3. **Validación Previa Obligatoria:** Ningún PR se abre ni se mergea sin pasar por la validación del `tester` (`npx tsc --noEmit` / `npm run build`).
