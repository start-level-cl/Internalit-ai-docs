# 🤖 Catálogo de Subagentes en Flowex

A continuación se presenta la nómina de subagentes registrados en `flowEx/.agents/subagents.json` para el desarrollo de la plataforma logística.

---

## 📋 Nómina de Subagentes de Flowex

| Subagente | Rol y Especialidad |
| :--- | :--- |
| **`orchestrator`** | Orquestador maestro responsable de delegar, secuenciar, coordinar y sintetizar tareas multi-agente. |
| **`planner`** | Generación de especificaciones, contratos DTO y roadmaps para servicios serverless y frontend. |
| **`frontend_coder`** | React, TypeScript, Tailwind CSS, Vite, gestión de estados y flujos de formularios para `Flowex-frontend`. |
| **`backend_coder`** | Handlers de AWS Lambda en TypeScript, capas compartidas (*Lambda Layers*), lógica de negocio y queries. |
| **`api_manager`** | Construcción de stacks en AWS CDK v2, endpoints en Amazon API Gateway, integraciones proxy y tests de IaC. |
| **`api_documenter`** | Mantenimiento de especificaciones OpenAPI 3.1.0, colecciones de Bruno y documentación en `Flowex-api-docs`. |
| **`tester`** | Ejecución de suites de pruebas automatizadas, chequeo de tipos TypeScript y verificación de builds. |
| **`git_manager`** | Control de versiones con Conventional Commits, branching strategy y seguimiento de pipelines. |
| **`auth_expert`** | Seguridad, gestión de JWT en cookies HTTP-Only, tokens de estado y autorización de roles (`root`, `admin`, `driver`, `client`). |
| **`otp_auditor`** | Generación de códigos OTP, integración con Meta WhatsApp Cloud API, eventos SQS y autoactivación. |
| **`issue_creator`** | Creación de issues estructurados, tareas de sprint y especificaciones consolidadas. |

---

## 🔍 Fichas Técnicas Destacadas

### 1. `auth_expert` (Roles y Status Tokens)
* **Roles Soportados:** `root` (superadministrador), `admin` (operaciones), `driver` (conductor de despacho), `client` (cliente final).
* **Mecanismo de Seguridad:** Tokens JWT almacenados en cookies seguras `HttpOnly; Secure; SameSite=Strict`. Tokens de estado efímeros para verificar números telefónicos antes de otorgar credenciales completas.

### 2. `otp_auditor` (WhatsApp Cloud API)
* **Mecanismo:** Despacho de eventos de verificación a colas Amazon SQS, consumidor Lambda que invoca la API de Meta Graph para entrega instantánea por WhatsApp, y validación criptográfica del código con expiración en 10 minutos.

### 3. `api_manager` (AWS CDK v2)
* **Mecanismo:** Stacks modulares en TypeScript que instancian `HttpApi` de API Gateway v2, definen `HttpLambdaIntegration`, configuran variables de entorno cifradas en AWS Secrets Manager y crean tablas DynamoDB con claves de partición optimizadas.
