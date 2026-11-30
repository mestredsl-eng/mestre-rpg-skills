# Changelog — mestre-rpg-skills

Todos as mudanças notáveis deste repositório são documentadas aqui.
Formato baseado em Keep a Changelog; versionamento semântico.

## [Unreleased]

### Added
- Skill `mestre-rpg-agent-workflow`: papéis, distribuição, paralelismo,
  handoffs, evidência e regra de integração dos agentes.

### Changed
- `mestre-rpg-domain`: explicita precedência das decisões canônicas do
  dono, resolução D10 por cancelamento, Sangue/Poder, Mundo Vivo e
  separação entre morte mecânica e registro civil.
- `mestre-rpg-quality-gates`: exige prova vinculada ao SHA exato,
  homologação independente, classificação de falhas e validação da
  composição após mudança de base.
- Inventário e README passam a listar a oitava skill exclusiva.

## [1.0.0] — 2026-11-26

### Added
- Estrutura inicial do repositório de skills do Mestre RPG.
- 7 skills exclusivas: `mestre-rpg-domain`, `mestre-rpg-architecture`,
  `mestre-rpg-database`, `mestre-rpg-realtime`, `mestre-rpg-ui-ux`,
  `mestre-rpg-git-governance`, `mestre-rpg-quality-gates`.
- `AGENT_SKILLS_INVENTORY.md` com inventário das skills públicas,
  origens, commits, licenças e mapeamento das exigências.
- Guias de instalação, contribuição e validação.

### Notes
- Skills públicas instaladas via `skills` CLI; commits registrados no inventário.
- Substituições de skills sem licença por equivalentes MIT/CC-BY-4.0.
