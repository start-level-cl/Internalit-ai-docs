# 🧠 Catálogo de Skills & Estándares

Las **skills** son paquetes modulares de instrucciones, directivas y patrones de diseño ubicados en `.agents/skills/`. Cada skill contiene un archivo [`SKILL.md`](file:///C:/Users/joyta/OneDrive/Desktop/inspytech/Internalit/.agents/skills/board_orchestrator/SKILL.md) con metadatos YAML y directrices técnicas.

---

## 🗂️ Inventario de Skills

```
Internalit/.agents/skills/
├── auth_expert/
│   └── SKILL.md
├── backend_coder/
│   └── SKILL.md
├── board_orchestrator/
│   └── SKILL.md
├── git_manager/
│   └── SKILL.md
├── issue_creator/
│   └── SKILL.md
├── otp_auditor/
│   └── SKILL.md
├── pii_auditor/
│   └── SKILL.md
├── planner/
│   └── SKILL.md
├── user_profile_standards/
│   └── SKILL.md
└── api_documenter/
    └── SKILL.md
```

---

## 📘 Detalle de Skills Destacadas

### 1. `board_orchestrator`
* **Ubicación:** `.agents/skills/board_orchestrator/SKILL.md`
* **Contenido:** Especificación completa de integración con GitHub Projects v2, máquina de estados de revisión por labels (`aprobado`/`correcciones`), auto-desbloqueo de tareas bloqueadas (`unblock-ready`) y comandos CLI auxiliares.

### 2. `pii_auditor` (Ley N° 21.719 de Chile)
* **Ubicación:** `.agents/skills/pii_auditor/SKILL.md`
* **Contenido:**
  - Mapeo exhaustivo de campos PII (RUT, Nombres, Email, Teléfono, Dirección, IP).
  - Reglas de minimización y ofuscación en logs de producción.
  - Verificación de consentimiento explícito e integración con el servicio central de consentimientos vía IAM SigV4.
  - Implementación técnica de los derechos ARCOP.

### 3. `user_profile_standards`
* **Ubicación:** `.agents/skills/user_profile_standards/SKILL.md`
* **Contenido:** Arquitectura estandarizada de perfil de usuario y preferencias de privacidad en la SPA React y servicios backend, garantizando una experiencia coherente y segura en todo el ecosistema.

### 4. `backend_coder`
* **Ubicación:** `.agents/skills/backend_coder/SKILL.md`
* **Contenido:** Convenciones de código para microservicios Express/Lambda dual, estructura de controladores, inyección de dependencias, manejo de transacciones PostgreSQL con cliente `pg` y contratos de respuesta estándar.

### 5. `issue_creator`
* **Ubicación:** `.agents/skills/issue_creator/SKILL.md`
* **Contenido:** Plantilla canónica de GitHub Issues con checklist de subagentes requeridos, notas técnicas, criterios de aceptación y asignación obligatoria de la etiqueta `agy`.
