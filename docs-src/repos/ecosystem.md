# 📦 Mapa del Ecosistema de Repositorios (Internalit)

El producto **Internalit** se compone de varios microservicios y módulos independientes alojados en la organización [**start-level-cl**](https://github.com/start-level-cl).

---

## 🗺️ Matriz de Repositorios

| Repositorio | Stack Tecnológico | Propósito y Alcance |
| :--- | :--- | :--- |
| [**`Internalit-serviceClient-backend`**](https://github.com/start-level-cl/Internalit-serviceClient-backend) | Node.js, Express, TypeScript, PostgreSQL, AWS S3/SQS | Backend de lógica de negocio central (Tickets, Clientes, Planes, Reuniones, Facturación, Presigned URLs). |
| [**`Internalit-serviceClient-frontend`**](https://github.com/start-level-cl/Internalit-serviceClient-frontend) | React 18, Vite, Tailwind CSS, TypeScript | SPA de gestión para clientes y equipo de atención técnica. |
| [**`Internalit-serviceClient-auth`**](https://github.com/start-level-cl/Internalit-serviceClient-auth) | Node.js, Express, TypeScript, JWT, Bcrypt | Microservicio de autenticación, gestión de tokens, invitaciones y roles de usuario. |
| [**`Internalit-serviceClient-iac`**](https://github.com/start-level-cl/Internalit-serviceClient-iac) | AWS CDK v2, TypeScript | Infraestructura como Código (VPC, API Gateway HTTP API v2, Lambdas, IAM, Secrets). |
| [**`Internalit-serviceClient-notification-lambda`**](https://github.com/start-level-cl/Internalit-serviceClient-notification-lambda) | AWS Lambda, TypeScript, SQS, SES | Consumidor de eventos SQS para envío de correos y notificaciones transaccionales. |
| [**`Internalit-ai-docs`**](https://github.com/start-level-cl/Internalit-ai-docs) | VitePress, Mermaid, Vercel | Portal oficial de documentación de IA, subagentes, skills y orquestación. |

---

## 🌿 Convenciones de Ramas y Flujo Git

* **Rama Principal de Integración:** `develop`
* **Rama de Producción:** `main`
* **Prefijos de Ramas de Trabajo:**
  - `feat/issue-<n>-<slug>` (para nuevas funcionalidades)
  - `fix/issue-<n>-<slug>` (para correcciones de bugs)
  - `chore/issue-<n>-<slug>` (para mantenimiento o tareas internas)
* **Formato de Commits:** [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`).
