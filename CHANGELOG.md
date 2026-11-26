# Changelog — mestre-rpg-skills

Todos as mudanças notáveis deste repositório são documentadas aqui.
Formato baseado em Keep a Changelog; versionamento semântico.

## [Unreleased]

## [1.0.0] — 2026-11-26

### Added

- Estrutura inicial do repositório de skills do Mestre RPG.
- 7 skills exclusivas: `mestre-rpg-domain`, `mestre-rpg-architecture`,
  `mestre-rpg-database`, `mestre-rpg-realtime`, `mestre-rpg-ui-ux`,
  `mestre-rpg-git-governance`, `mestre-rpg-quality-gates`.
- `AGENT_SKILLS_INVENTORY.md` com inventário completo das 24 skills
  públicas instaladas (origem, commit, licença, mapeamento das 12
  exigências).
- `installation/README.md` com instalação/atualização para todos os
  agentes.
- `CONTRIBUTING.md`, `LICENSE` (MIT), `references/`, `templates/`.

### Notas

- Skills públicas instaladas via `skills` CLI v1.9.0, escopo global,
  commits registrados no inventário.
- Substituições justificadas: Database Schema →
  `database-schema-reviewer`; Frontend Design →
  `styling-and-design-tokens` + `accessibility`; Playwright →
  `playwright-test-reviewer`; React Best Practices → `react`
  (danielteles, CC-BY-4.0).
- `validation/` com exercício TDD (RED→GREEN) e systematic-debugging
  aplicados a código de domínio real, sem tocar o projeto principal.
- Resolução de licenciamento: skills do `vercel-labs/agent-skills`
  (sem LICENSE) removidas e substituídas por equivalentes CC-BY-4.0.
  Todas as 25 skills públicas têm licença MIT ou CC-BY-4.0.
