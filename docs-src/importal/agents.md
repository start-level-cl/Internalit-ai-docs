# 🤖 Catálogo de Subagentes en Importal

A continuación se detalla la nómina de subagentes registrados en `Importal/.agents/subagents.json` y sus directivas operativas.

---

## 📋 Nómina de Subagentes

| Subagente | Rol y Responsabilidad |
| :--- | :--- |
| **`disc_bot`** | Integración y comunicación bidireccional con el bot de Discord en el servidor `InspyTech`. |
| **`planner`** | Generación de planes estructurados, checklists y especificaciones para desarrollo basado en especificaciones (*spec-driven development*). |
| **`backend_coder`** | Implementación y modificación de código backend NestJS, DTOs, controladores, servicios, entidades de base de datos y scripts de entorno local. |
| **`pii_auditor`** | Auditoría de datos personales, minimización de PII y cumplimiento de la Ley N° 21.719 de Chile. |
| **`api_documenter`** | Redacción de guías de API, especificaciones OpenAPI, changelogs y arquitectura en `importal-api-docs`. |
| **`git_manager`** | Staging, commits estandarizados (*Conventional Commits*), push y monitoreo de despliegues. |
| **`issue_creator`** | Creación de issues estructurados con plantillas de sprint y criterios de aceptación. |

---

## 🔍 Fichas Técnicas

### 1. `backend_coder` (NestJS / AWS Lambdas)
* **Alcance:** Controladores, módulos y servicios en NestJS, queries PostgreSQL/TypeORM, Lambdas de procesamiento asíncrono para pedidos, bodegueros y cobros.
* **Estándar:** DTOs estrictamente tipados con `class-validator`, manejo global de excepciones y transformaciones seguras.

### 2. `pii_auditor` (Ley N° 21.719)
* **Alcance:** Controladores de clientes, bodegueros y cobros.
* **Reglas:** Ofuscación de RUT y datos de tarjetas, no persistir datos sensibles en logs de CloudWatch, y registro de accesos.

### 3. `api_documenter`
* **Alcance:** Mantenimiento del repositorio `Importal/importal-api-docs` (VitePress), colecciones de Bruno y `docs/changelog_ai.md`.
* **Comando de Compilación:** `npm run docs:build`.
