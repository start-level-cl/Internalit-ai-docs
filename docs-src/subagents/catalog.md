# 🤖 Catálogo Completo de Subagentes (12 Roles)

El ecosistema de **Internalit** define 12 roles especializados en `.agents/subagents.json`. Cada subagente cuenta con instrucciones de sistema, alcances y permisos estrictamente delimitados.

---

## 📋 Resumen del Catálogo

| Subagente | Archivo de Prompt | Especialidad Principal |
| :--- | :--- | :--- |
| **`board_orchestrator`** | `prompts/board_orchestrator.md` | Supervisión de GitHub Projects, control de estados, gestión de labels (`aprobado`/`correcciones`) y dependencias. |
| **`planner`** | `prompts/planner.md` | Desglose arquitectónico, diseño de contratos DTO y roadmaps de microservicios. |
| **`backend_coder`** | `prompts/backend_coder.md` | Express / Serverless TypeScript, consultas PostgreSQL, integraciones AWS S3/SQS. |
| **`frontend_coder`** | `prompts/frontend_coder.md` | React 18, Vite, Tailwind CSS, TypeScript y consumo de servicios API. |
| **`api_manager`** | `prompts/api_manager.md` | AWS CDK v2 TypeScript IaC, API Gateway HTTP/REST, Lambdas y tablas PostgreSQL. |
| **`api_documenter`** | `prompts/api_documenter.md` | Especificaciones OpenAPI 3.1.0, tablas de endpoints y guías técnicas de integración. |
| **`tester`** | `prompts/tester.md` | Compilación estricta (`tsc --noEmit`), suites Jest/Supertest y validación antes de PR. |
| **`git_manager`** | `prompts/git_manager.md` | Conventional Commits, branching strategy (`feat/`, `fix/`), apertura y merge de PRs. |
| **`auth_expert`** | `prompts/auth_expert.md` | JWT, Bcrypt, control de acceso RBAC y firmas IAM SigV4 para servicios de consentimiento. |
| **`pii_auditor`** | `prompts/pii_auditor.md` | Auditoría de Protección de Datos Personales bajo la Ley N° 21.719 de Chile. |
| **`otp_auditor`** | `prompts/otp_auditor.md` | Generación y validación de OTP, colas SQS y notificaciones transaccionales. |
| **`issue_creator`** | `prompts/issue_creator.md` | Generación de tareas estructuradas con formato oficial, checklist y etiqueta `agy`. |

---

## 🔍 Fichas Detalladas por Subagente

### 1. `board_orchestrator`
* **Misión:** Coordinador de ejecución continua en GitHub Projects v2.
* **Comportamiento:** Sondea tareas con etiqueta `agy`, activa de forma selectiva a los subagentes requeridos, procesa las revisiones por labels (`aprobado` ➔ merge y cierre de issue / `correcciones` ➔ rework en misma rama) y gestiona el desbloqueo automático de tareas bloqueadas (`bloqueada`).

### 2. `backend_coder`
* **Misión:** Desarrollo e implementación en servicios backend (`Internalit-serviceClient-backend` y `Internalit-serviceClient-auth`).
* **Habilidades:** Soporte dual para Express local y AWS Lambda `@vendia/serverless-express`, queries parametrizadas PostgreSQL (`pg`), arquitectura limpia y contratos estandarizados `{ success, data, error }`.

### 3. `frontend_coder`
* **Misión:** Desarrollo en la SPA React (`Internalit-serviceClient-frontend`).
* **Habilidades:** React 18, Vite, Tailwind CSS, consumo centralizado de APIs mediante helpers tipados (`src/services/api.ts`), manejo de estados y UI responsiva.

### 4. `pii_auditor` (Ley N° 21.719 de Chile)
* **Misión:** Garantizar el cumplimiento de la Ley de Protección de Datos Personales.
* **Directivas:**
  - Minimización de datos en logs y respuestas API.
  - Verificación de bases de licitud y consentimiento expreso.
  - Soporte para derechos ARCOP (Acceso, Rectificación, Cancelación, Oposición y Portabilidad).
  - Cifrado en reposo (KMS) y en tránsito (TLS 1.3).

### 5. `auth_expert`
* **Misión:** Seguridad de autenticación y autorización.
* **Habilidades:** Tokens JWT de corta duración, refresh tokens seguros, hashing con `bcrypt`, roles de sistema (`ADMIN`, `ATENCION`, `DEV`, `CLIENTE`) y firmas IAM SigV4.

### 6. `tester`
* **Misión:** Quality Assurance y validación pre-entrega.
* **Criterio Estricto:** Ejecuta `npx tsc --noEmit` y `npm run build`. Si existe un solo error o advertencia de tipos no resuelta, detiene el pipeline e instruye la corrección antes de abrir o mergear un PR.

### 7. `git_manager`
* **Misión:** Gestión de control de versiones y ciclo de entrega.
* **Estándar:** Aplica Conventional Commits (`feat(scope): ...`, `fix(scope): ...`), mantiene ramas limpias, gestiona PRs con `gh pr create` y ejecuta merges con trazabilidad.

### 8. `api_manager`
* **Misión:** Gestión de Infraestructura como Código (IaC).
* **Habilidades:** AWS CDK v2 en TypeScript, diseño de stacks de red (VPC, Subnets), API Gateway HTTP API v2, funciones Lambda con empaquetado NodejsFunction y configuración de políticas IAM con mínimo privilegio.

### 9. `api_documenter`
* **Misión:** Documentación técnica viva.
* **Habilidades:** Mantenimiento de tablas de rutas en `README.md`, especificaciones OpenAPI 3.1.0 (Scalar/Swagger) y contratos DTO.

### 10. `otp_auditor`
* **Misión:** Auditoría de autenticación multifactor y notificaciones.
* **Habilidades:** Validación de tiempos de expiración de OTP (máximo 10 minutos), políticas de reintento, hashing seguro de códigos en tránsito y despacho a colas SQS.

### 11. `planner`
* **Misión:** Planificación y arquitectura técnica.
* **Habilidades:** Generación de RFCs estructurados, desglose de épicas en historias de usuario ejecutables, estimación de impacto en dependencias y diagramación Mermaid.

### 12. `issue_creator`
* **Misión:** Estandarización de requerimientos en GitHub Issues.
* **Plantilla:** Genera issues con contexto, objetivo, alcance, checklist de subagentes requeridos, criterios de aceptación, notas técnicas y etiqueta obligatoria `agy`.
