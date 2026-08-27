import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    title: 'InspyTech AI Docs',
    description: 'Documentación Oficial del Ecosistema Autónomo de Agentes, Subagentes y Skills para Internalit, Importal y Flowex',
    outDir: '../docs',
    cleanUrls: true,
    markdown: {
      math: true
    },
    themeConfig: {
      nav: [
        { text: 'Inicio', link: '/' },
        { text: 'Internalit', items: [
          { text: 'Arquitectura & Orquestación', link: '/architecture/overview' },
          { text: 'Ciclo de Vida de Tarjetas', link: '/orchestrator/lifecycle' },
          { text: 'Revisión por Labels (PRs)', link: '/orchestrator/pr-reviews' },
          { text: 'Runner Autónomo (/schedule)', link: '/orchestrator/schedule-runner' },
          { text: 'Catálogo de Subagentes (12)', link: '/subagents/catalog' },
          { text: 'Catálogo de Skills', link: '/skills/catalog' },
          { text: 'Herramienta board_manager.js', link: '/tooling/board-manager' }
        ]},
        { text: 'Flujo Claude Code', items: [
          { text: 'Extremos del Pipeline', link: '/claude-flow/overview' },
          { text: 'Generación de Issues (pm-internalit)', link: '/claude-flow/issue-generation' },
          { text: 'Revisión Autónoma de PRs', link: '/claude-flow/pr-review' }
        ]},
        { text: 'Importal', items: [
          { text: 'Visión General de Importal', link: '/importal/overview' },
          { text: 'Subagentes de Importal', link: '/importal/agents' },
          { text: 'Bot de Discord (disc_bot)', link: '/importal/disc-bot' }
        ]},
        { text: 'Flowex', items: [
          { text: 'Visión General de Flowex', link: '/flowex/overview' },
          { text: 'Subagentes de Flowex', link: '/flowex/agents' },
          { text: 'Flujos & Master Orchestrator', link: '/flowex/workflows' }
        ]},
        { text: 'Ecosistema & Replicación', items: [
          { text: 'Matriz Comparativa de Agentes', link: '/ecosystem/comparison' },
          { text: 'Guía de Replicación Paso a Paso', link: '/replication/step-by-step' },
          { text: 'Mapa de Repositorios', link: '/repos/ecosystem' }
        ]}
      ],
      sidebar: [
        {
          text: 'Introducción & Visión General',
          items: [
            { text: 'Resumen Ejecutivo', link: '/' },
            { text: 'Matriz Comparativa Multi-App', link: '/ecosystem/comparison' },
            { text: 'Mapa de Repositorios InspyTech', link: '/repos/ecosystem' }
          ]
        },
        {
          text: 'Internalit — Agentes & Tablero',
          items: [
            { text: 'Arquitectura Global', link: '/architecture/overview' },
            { text: 'Ciclo de Vida & Estados (Project 11)', link: '/orchestrator/lifecycle' },
            { text: 'Máquina de Revisión por Labels', link: '/orchestrator/pr-reviews' },
            { text: 'Runner Autónomo (/schedule)', link: '/orchestrator/schedule-runner' },
            { text: 'Catálogo de 12 Subagentes', link: '/subagents/catalog' },
            { text: 'Catálogo de Skills', link: '/skills/catalog' },
            { text: 'Herramienta board_manager.js', link: '/tooling/board-manager' }
          ]
        },
        {
          text: 'Internalit — Flujo Claude Code',
          items: [
            { text: 'Extremos del Pipeline', link: '/claude-flow/overview' },
            { text: 'Generación de Issues (pm-internalit)', link: '/claude-flow/issue-generation' },
            { text: 'Revisión Autónoma de PRs (pr_reviewer)', link: '/claude-flow/pr-review' }
          ]
        },
        {
          text: 'Importal — Agentes & Discord',
          items: [
            { text: 'Visión General de Importal', link: '/importal/overview' },
            { text: 'Subagentes Especializados', link: '/importal/agents' },
            { text: 'Subagente & Skill disc_bot', link: '/importal/disc-bot' }
          ]
        },
        {
          text: 'Flowex — Serverless & Master Orchestrator',
          items: [
            { text: 'Visión General de Flowex', link: '/flowex/overview' },
            { text: 'Subagentes Especializados', link: '/flowex/agents' },
            { text: 'Master Orchestrator & Flujos', link: '/flowex/workflows' }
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
        message: 'Portal Unificado de Documentación Técnica de Agentes Autónomos — InspyTech',
        copyright: 'Copyright © 2026 start-level-cl'
      }
    }
  })
)
