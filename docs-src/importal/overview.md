# 📦 Visión General de Agentes en Importal (Pascal Store)

**Importal** (Pascal Store) es la plataforma de gestión de importaciones, bodega, catálogo, pedidos y cobros de InspyTech. Su arquitectura multi-agente está optimizada para el desarrollo sobre microservicios **NestJS**, AWS Lambdas, bases de datos relacionales y un canal de comunicación directo con desarrolladores vía **Discord**.

---

## 📐 Flujo Multi-Agente en Importal

```mermaid
flowchart LR
    Discord["💬 Canal Discord (#importal-cambios)"] --> Bot["🤖 disc_bot (Hilo dedicado)"]
    Bot --> Plan["📋 planner (Desglose técnico)"]
    Plan --> Code["💻 backend_coder (NestJS / Lambdas)"]
    Code --> PII["🔐 pii_auditor (Ley 21.719)"]
    PII --> Doc["📚 api_documenter (VitePress / Bruno)"]
    Doc --> Git["🚀 git_manager (Conventional Commits)"]
    Git --> BotResponse["💬 disc_bot responde al hilo con DTO y ruta"]
```

---

## 🎯 Pilares del Ecosistema Importal

1. **Atención Centralizada vía Discord (`disc_bot`):**
   * Las solicitudes técnicas y consultas de integración del equipo Frontend se procesan directamente desde Discord.
   * El agente interactúa **exclusivamente en hilos derivados** (*threads*), entregando contratos de API exactos (método, ruta, estructura JSON, códigos HTTP).

2. **Auditoría Legal Rigurosa (`pii_auditor`):**
   * Protección de datos personales según la **Ley N° 21.719 de Chile**.
   * Reglas de minimización en logs de cobros, direcciones de entrega, datos de bodegueros y clientes.

3. **Documentación Viva e Interactiva (`importal-api-docs`):**
   * Mantención continua del portal VitePress y colecciones Bruno para pruebas funcionales.
