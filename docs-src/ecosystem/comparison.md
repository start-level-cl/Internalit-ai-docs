# 🌐 Matriz Comparativa del Ecosistema InspyTech

A continuación se presenta el mapa comparativo de los tres grandes ecosistemas de InspyTech (**Internalit**, **Importal** y **Flowex**), sus stacks, especializaciones de subagentes y mecanismos de orquestación.

---

## 📊 Comparativa de Ecosistemas

| Dimensión | 🎯 Internalit | 📦 Importal (Pascal Store) | ⚡ Flowex |
| :--- | :--- | :--- | :--- |
| **Dominio del Negocio** | Gestión B2B de clientes, planes, landing pages y tickets | E-commerce, bodega, cobros e importaciones | Logística de despachos, conductores y tracking en tiempo real |
| **Stack Backend** | Node.js / Express dual (Serverless Lambda + Local) | NestJS modular + AWS Lambdas | 100% Serverless AWS Lambda en TypeScript |
| **Stack Frontend** | React 18, Vite, Tailwind CSS | React, Next.js, Vite | React 18, Vite, Tailwind CSS |
| **Infraestructura (IaC)** | AWS CDK v2 en TypeScript | AWS CDK v2 en TypeScript | AWS CDK v2 en TypeScript |
| **Orquestador Principal** | `board_orchestrator` (GitHub Projects v2) | `planner` + `disc_bot` (Discord) | `orchestrator` (Master Multi-Agente) |
| **Mecanismo de Revisión** | Labels en PR (`aprobado` / `correcciones`) | Revisión en hilos de Discord + PRs | Revisión estructurada por subagentes |
| **Mecanismo de Desbloqueo** | Automático vía `unblock-ready` (`bloqueada`) | Secuencial en especificaciones | Secuencial por Master Orchestrator |
| **Autenticación & Roles** | JWT, RBAC (`ADMIN`, `ATENCION`, `DEV`, `CLIENTE`) | JWT, Roles de Bodega y Cliente | Cookies `HttpOnly`, Status Tokens, Roles (`root`, `admin`, `driver`, `client`) |
| **Auditoría Legal PII** | Ley N° 21.719 + Servicio Consentimiento SigV4 | Ley N° 21.719 (Datos de bodegueros y cobros) | Ley N° 21.719 (Datos de conductores y clientes) |
| **Notificaciones / OTP** | SQS + SES Lambda | SQS + Notificaciones de Bodega | Meta WhatsApp Cloud API + SQS |
| **Canal de Interacción** | GitHub Projects v2 (Project 11) | Discord Server `#importal-cambios` | Antigravity CLI / GitHub Repos |
| **Portal de Documentación** | [Internalit AI Docs](https://internalit-ai-docs.vercel.app) | `importal-api-docs` | `Flowex-api-docs` |

---

## 🤖 Nómina Consolidada de Subagentes

```mermaid
mindmap
  root((Subagentes InspyTech))
    Orquestación
      board_orchestrator (Internalit)
      orchestrator (Flowex)
      disc_bot (Importal)
    Desarrollo
      backend_coder (Todos)
      frontend_coder (Internalit / Flowex)
      api_manager (Internalit / Flowex)
    Calidad y DevOps
      tester (Todos)
      git_manager (Todos)
      api_documenter (Todos)
    Seguridad y Legal
      auth_expert (Internalit / Flowex)
      pii_auditor (Ley 21.719 - Todos)
      otp_auditor (Internalit / Flowex)
    Planificación
      planner (Todos)
      issue_creator (Todos)
```
