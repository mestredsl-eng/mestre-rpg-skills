# Changelog — mestre-rpg-skills

Todas as mudanças notáveis deste repositório são documentadas aqui.
Formato baseado em Keep a Changelog; versionamento semântico.

## [Unreleased]

### Changed

- `mestre-rpg-realtime`: registra o ciclo de vida canônico do Mundo Vivo,
  a distinção entre configuração manual e simulação autônoma e o estado
  ainda pendente do relógio de campanha; não presume que o helper já exista.
- `mestre-rpg-architecture`: atualiza a referência de migrations para
  `0000–0061+` e exige conferir a migration mais recente no código.
- `mestre-rpg-quality-gates`: remove a orientação para usar a skill
  pública retirada `web-design-guidelines`, substitui por
  `styling-and-design-tokens` + `accessibility` e fortalece os gates
  de simulação temporal e comparação visual A/B da #132.
- `README.md` e `AGENT_SKILLS_INVENTORY.md`: atualizam o escopo das
  skills exclusivas e registram que commits na biblioteca não provam
  a atualização de cada agente/máquina. O histórico de origem, licença,
  commits e validações da instalação inicial foi preservado.

### Notes

- Esta atualização documenta decisões e evidências de 30/11/2026.
  O Dono ratificou congelamento integral: `data_alvo` também para durante
  o freeze e não há catch-up na retomada. Relógio lógico e migração dos
  acordos existentes ainda precisam ser implementados; `mundoVivoAtivo`
  não deve ser presumido existente antes da integração.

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
  Todas as 25 skills públicas instaladas têm licença MIT ou CC-BY-4.0.
