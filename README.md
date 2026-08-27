# 🤖 Internalit AI Docs

Portal oficial de documentación técnica sobre el **ecosistema autónomo de agentes de IA, subagentes, skills, orquestación en GitHub Projects v2 y máquina de revisión de PRs por labels** de Internalit.

---

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo local
npm run dev

# Compilar para producción
npm run build

# Previsualizar compilación local
npm run preview
```

---

## 🏛️ Arquitectura del Ecosistema

- **VitePress 1.2+**: Generador de sitios estáticos de documentación con Vue 3 y Vite.
- **Mermaid Plugin**: Diagramación nativa interactiva para máquinas de estado, flujos y arquitecturas.
- **Despliegue Continuo**: Integrado con Vercel.

---

## 📚 Secciones Documentadas

1. **Arquitectura Global**: Interacción entre el orquestador central, 12 subagentes y GitHub Projects v2.
2. **Ciclo de Vida de Tablero**: Estados `Backlog`, `Ready for Dev`, `In Progress`, `In Review / PR` y `Done`.
3. **Revisión de PRs por Labels**: Protocolo de `aprobado` (merge + close issue) y `correcciones` (rework en misma rama + remove label).
4. **Runner Autónomo (`/schedule`)**: Programación reactiva cada 5 minutos en Antigravity.
5. **Catálogo de 12 Subagentes**: Prompts, herramientas y responsabilidades de cada rol.
6. **Catálogo de Skills**: Especificaciones modulares `SKILL.md` (Ley 21.719 PII, Auth, Backend, Standards).
7. **Herramienta `board_manager.js`**: Referencia completa del script CLI GraphQL.
8. **Guía de Replicación Paso a Paso**: Instrucciones para reproducir este sistema desde cero.
