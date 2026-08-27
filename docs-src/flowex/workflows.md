# 🔄 Flujos & Master Orchestrator en Flowex

El **Master Orchestrator** de Flowex opera como el director de orquesta que coordina ejecuciones multi-agente en tareas de gran escala que abarcan simultáneamente infraestructura en la nube, handlers serverless y vistas de frontend.

---

## 🧭 Flujo Secuencial de Desarrollo en Flowex

```mermaid
sequenceDiagram
    autonumber
    actor Usuario as 👤 Usuario / Requerimiento
    participant Orch as 👑 Master Orchestrator
    participant Plan as 📋 planner
    participant IaC as ☁️ api_manager (CDK)
    participant Back as 💻 backend_coder (Lambda)
    participant Front as 💻 frontend_coder (React)
    participant Test as 🧪 tester
    participant Doc as 📚 api_documenter
    participant Git as 🚀 git_manager
    
    Usuario->>Orch: Solicita nuevo flujo (ej. Registro de Conductor)
    Orch->>Plan: Diseña arquitectura, DTOs y endpoints
    Plan-->>Orch: Plan técnico consolidado
    
    par Infraestructura y Backend
        Orch->>IaC: Define tabla DynamoDB y ruta API Gateway en CDK
        Orch->>Back: Implementa handler Lambda TypeScript
    end
    
    IaC-->>Orch: Stacks CDK validados
    Back-->>Orch: Handlers y capas completadas
    
    Orch->>Front: Implementa pantalla en React y servicio API
    Front-->>Orch: UI terminada
    
    Orch->>Test: Ejecuta typecheck (`tsc --noEmit`) y tests Jest
    Test-->>Orch: 0 errores detectados
    
    Orch->>Doc: Actualiza Flowex-api-docs y Bruno collections
    Doc-->>Orch: Documentación sincronizada
    
    Orch->>Git: Conventional Commit y Push a rama de entrega
    Git-->>Orch: Pull Request listo
    Orch-->>Usuario: Entrega consolidada
```

---

## 🔒 Reglas de Ejecución del Master Orchestrator

1. **Paralelismo Inteligente:** Las tareas independientes (como la definición de infraestructura CDK y la escritura del handler Lambda) se secuencian para ejecutarse en paralelo sin colisión.
2. **Puerta de Calidad Innegociable:** El subagente `tester` debe otorgar su veredicto verde antes de autorizar a `git_manager` para realizar el commit y push.
3. **Contratos Documentados en Vivo:** Cada nuevo endpoint debe quedar registrado en las colecciones Bruno y en el portal `Flowex-api-docs` antes de dar por cerrada la tarea.
