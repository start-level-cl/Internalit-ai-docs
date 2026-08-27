---
layout: home

hero:
  name: "Internalit AI Docs"
  text: "Ecosistema Autónomo de Agentes & Orquestación"
  tagline: "Documentación integral del sistema de 12 subagentes, skills especializadas, orquestación continua de GitHub Projects v2 y máquina de revisión de PRs basada en labels."
  actions:
    - theme: brand
      text: Explorar Arquitectura 🚀
      link: /architecture/overview
    - theme: alt
      text: Guía de Replicación ⚙️
      link: /replication/step-by-step
    - theme: alt
      text: Catálogo de Subagentes 🤖
      link: /subagents/catalog

features:
  - icon: 🎯
    title: Orquestador de Tablero (GitHub Projects v2)
    details: Supervisión reactiva en tiempo real sobre start-level-cl/projects/11 con filtrado estricto por etiqueta 'agy', transiciones automáticas y cierre explícito de issues.
  - icon: 🚦
    title: Revisión de PRs por Labels
    details: Máquina de estados desacoplada basada en labels ('aprobado' para merge/cierre y 'correcciones' para rework en la misma rama sin bucles infinitos).
  - icon: 🔓
    title: Desbloqueo Automático de Dependencias
    details: Resolución inteligente de issues bloqueadas ('bloqueada') cuando sus dependencias son completadas y mergeadas a Done.
  - icon: 🤖
    title: 12 Subagentes Especializados
    details: Despacho selectivo a roles dedicados de Backend, Frontend, Auth, PII (Ley 21.719), Testing, Git, Planificación y Documentación.
  - icon: 🧠
    title: Catálogo Modular de Skills
    details: Directivas y guías reutilizables estructuradas con SKILL.md y scripts de soporte integrados en el workspace de Antigravity.
  - icon: ⏱️
    title: Runner Autónomo (/schedule)
    details: Ejecución periódica no invasiva mediante Reactive Wakeup en Antigravity para desarrollo y entrega continua sin intervención humana.
---

## 🧭 Flujo Global del Sistema

```mermaid
graph TD
    A["📥 Backlog (GitHub Projects v2)"] --> B["🎯 Ready for Dev (con label 'agy')"]
    B --> C["⚙️ In Progress (board_orchestrator)"]
    C --> D["🤖 Despacho Selectivo de Subagentes"]
    D --> E["🧪 Validación con Tester (tsc 0 errores)"]
    E --> F["🚀 Git Manager abre Pull Request"]
    F --> G["🧪 In Review / PR (Espera Humana)"]
    
    G -- "Label [aprobado]" --> H["🔀 Merge PR + Cierre Issue + unblock-ready"]
    H --> I["✅ Done"]
    
    G -- "Label [correcciones]" --> J["🔁 Rework en misma rama + Retiro de label"]
    J --> G
```

---

## 📊 Métricas y Capacidades Clave

| Capacidad | Descripción | Estado |
| :--- | :--- | :--- |
| **Tablero Oficial** | `start-level-cl/projects/11` (Status Field: `PVTSSF_lADOEF7omc4BhpdOzhgkbkc`) | 🟢 Operativo |
| **Filtro Exclusivo** | Etiqueta `agy` (solo toma tarjetas asignadas al agente) | 🟢 Activo |
| **Revisión Desacoplada** | `aprobado` ➔ Merge & Close \| `correcciones` ➔ Auto-Rework | 🟢 Verificado |
| **Dependencias** | Detección de `bloqueada` y liberación automática vía `unblock-ready` | 🟢 Activo |
| **Subagentes Disponibles** | 12 agentes especializados registrados en `.agents/subagents.json` | 🟢 12 Roles |
| **Auditoría Legal** | Cumplimiento Ley N° 21.719 de Chile sobre Protección de Datos Personales | 🟢 Integrado |
