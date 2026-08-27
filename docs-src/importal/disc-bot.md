# 💬 Subagente & Skill: `disc_bot` (Integración Discord)

El subagente y skill [`disc_bot`](file:///C:/Users/joyta/OneDrive/Desktop/inspytech/Importal/.agents/skills/disc_bot/SKILL.md) es un componente exclusivo de **Importal** que permite conectar al agente de IA con los desarrolladores humanos a través del bot oficial de Discord (`discord-bot`).

---

## 🎯 Misión y Reglas de Operación

1. **Interacción Exclusiva en Hilos (`threads`):**
   * **Prohibición:** Nunca responde directamente en el canal general para evitar ruido.
   * **Comportamiento:** Crea o responde dentro de un hilo (*thread*) derivado del mensaje específico de la consulta.

2. **Contexto Centrado en el Desarrollador Frontend:**
   Cada respuesta generada por `disc_bot` debe contener la información técnica exacta para consumir el endpoint:
   - **Método HTTP y Ruta:** Ej. `GET /api/v1/cliente/cobros`
   - **Estructura y Tipos del JSON de Respuesta:**
     ```typescript
     {
       "success": true,
       "data": {
         "id": "cobro_123",
         "amount": 15000,
         "opens_at": "2026-08-27T12:00:00Z"
       }
     }
     ```
   - **Parámetros Query, Headers y DTO de entrada.**
   - **Códigos de Estado HTTP:** `200 OK`, `400 Bad Request`, `401 Unauthorized`.

---

## 🔄 Flujo de Ciclo Completo Multi-Agente

Cuando se procesa una solicitud técnica originada en Discord, el sistema no se limita a programar el cambio, sino que ejecuta la cadena de valor completa:

```mermaid
sequenceDiagram
    autonumber
    actor Dev as 👨‍💻 Frontend Dev (Discord)
    participant Bot as 🤖 disc_bot
    participant Backend as 💻 backend_coder
    participant Doc as 📚 api_documenter
    participant Git as 🚀 git_manager
    
    Dev->>Bot: Consulta o solicitud técnica en #importal-cambios
    Bot->>Bot: Abre hilo (thread) derivado
    Bot->>Backend: Despacha desarrollo en NestJS / Lambdas
    Backend->>Doc: Actualiza docs-src VitePress y colecciones Bruno
    Doc->>Git: Staging, Conventional Commit y Push
    Git->>Bot: Confirmación de entrega
    Bot->>Dev: Responde en el hilo con el DTO final, ruta y ejemplos
```

---

## ⚙️ Configuración Técnica

* **Librería:** `discord.py`
* **Archivo de Entorno:** `discord-bot/.env` (`DISCORD_TOKEN`)
* **Servidor Oficial:** `InspyTech` (ID: `1520994788789194812`)
* **Canal Oficial:** `#importal-cambios` (ID: `1529838874346655888`)
