# ⚡ Visión General de Agentes en Flowex

**Flowex** es la plataforma logística serverless de InspyTech diseñada para optimizar la gestión de despachos, conductores, clientes y administración en tiempo real. Su sistema de agentes está especializado en arquitecturas **Serverless en AWS** (AWS CDK v2, AWS Lambda, Amazon API Gateway, DynamoDB / RDS, SQS y Meta WhatsApp Cloud API).

---

## 📐 Arquitectura Serverless de Flowex

```mermaid
flowchart TB
    Master["👑 Flowex Master Orchestrator"] --> Plan["📋 planner"]
    Master --> Front["💻 frontend_coder (React 18 / Tailwind)"]
    Master --> Back["💻 backend_coder (AWS Lambda TypeScript)"]
    Master --> IaC["☁️ api_manager (AWS CDK v2)"]
    Master --> Auth["🔐 auth_expert (HTTP-Only Cookies / Status Tokens)"]
    Master --> OTP["📲 otp_auditor (Meta WhatsApp Cloud API)"]
    Master --> Test["🧪 tester (Jest / Typecheck)"]
    Master --> Doc["📚 api_documenter (Flowex-api-docs / OpenAPI)"]
    Master --> Git["🚀 git_manager (Pipelines CI/CD)"]
```

---

## 🎯 Pilares del Ecosistema Flowex

1. **Master Orchestrator Desacoplado:**
   * Un agente orquestador maestro que coordina secuencias complejas entre frontend, lambdas e infraestructura IaC.
2. **Autenticación Multi-Rol y Tokens de Estado:**
   * Control de acceso basado en roles: `root`, `admin`, `driver`, `client`.
   * Gestión de tokens JWT en cookies `HttpOnly` y `Status Tokens` para flujos de registro progresivo.
3. **Verificación y Notificaciones OTP por WhatsApp:**
   * Generación segura de OTP y envío transaccional mediante la **Meta WhatsApp Cloud API** y colas Amazon SQS.
4. **Infraestructura como Código (AWS CDK v2):**
   * Definición tipada de API Gateways, integraciones Lambda proxy, tablas DynamoDB y roles IAM con `api_manager`.
