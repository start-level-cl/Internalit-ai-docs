import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    title: 'Internalit AI Docs',
    description: 'Documentación Oficial del Ecosistema Autónomo de Agentes, Subagentes, Skills y Orquestación GitHub Projects',
    outDir: '../docs',
    cleanUrls: true,
    markdown: {
      math: true
    },
    themeConfig: {
      nav: [
        { text: 'Inicio', link: '/' },
        { text: 'Arquitectura', link: '/architecture/overview' },
        { text: 'Orquestación & Tablero', items: [
          { text: 'Ciclo de Vida de Tarjetas', link: '/orchestrator/lifecycle' },
          { text: 'Revisión por Labels (PRs)', link: '/orchestrator/pr-reviews' },
          { text: 'Runner Autónomo (Schedule)', link: '/orchestrator/schedule-runner' },
          { text: 'Script board_manager.js', link: '/tooling/board-manager' }
        ]},
        { text: 'Subagentes & Skills', items: [
          { text: 'Catálogo de Subagentes (12)', link: '/subagents/catalog' },
          { text: 'Catálogo de Skills', link: '/skills/catalog' }
        ]},
        { text: 'Guía de Replicación', link: '/replication/step-by-step' },
        { text: 'Ecosistema Repos', link: '/repos/ecosystem' }
      ],
      sidebar: [
        {
          text: 'Introducción & Arquitectura',
          items: [
            { text: 'Resumen Ejecutivo', link: '/' },
            { text: 'Arquitectura Global de Agentes', link: '/architecture/overview' },
            { text: 'Mapa de Repositorios', link: '/repos/ecosystem' }
          ]
        },
        {
          text: 'Orquestador de Tablero (AGY)',
          items: [
            { text: 'Ciclo de Vida & Estados', link: '/orchestrator/lifecycle' },
            { text: 'Máquina de Revisión por Labels', link: '/orchestrator/pr-reviews' },
            { text: 'Runner Autónomo & Schedule', link: '/orchestrator/schedule-runner' },
            { text: 'Herramienta board_manager.js', link: '/tooling/board-manager' }
          ]
        },
        {
          text: 'Subagentes Especializados',
          items: [
            { text: 'Catálogo Completo (12 Subagentes)', link: '/subagents/catalog' }
          ]
        },
        {
          text: 'Skills & Estándares',
          items: [
            { text: 'Catálogo de Skills', link: '/skills/catalog' }
          ]
        },
        {
          text: 'Guía Práctica',
          items: [
            { text: 'Cómo Replicar este Flujo', link: '/replication/step-by-step' }
          ]
        }
      ],
      socialLinks: [
        { icon: 'github', link: 'https://github.com/start-level-cl' }
      ],
      footer: {
        message: 'Documentación Técnica de Agentes Autónomos — Internalit / InspyTech',
        copyright: 'Copyright © 2026 start-level-cl'
      }
    }
  })
)
