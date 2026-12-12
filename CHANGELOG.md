# Changelog — mestre-rpg-skills

Todas as mudanças notáveis deste repositório são documentadas aqui.
Formato baseado em Keep a Changelog; versionamento semântico.

## [Unreleased]

### Changed
- `mestre-rpg-database` (v1.2): atualizado para 119 tabelas e 99 migrations (até `0099_paginacao_loja_trabalho.sql`); adicionado domínio de Lugares & Editor Cartográfico (`world_places`, `world_packages`, `place_types`), Combate (`combate_encontros`, `contadores_mortes`) e Relógio do Mundo Vivo (`campaign_relogio_mundo`, `relogio_comandos`); documentada proteção contra violação de UNIQUE ao restaurar campanhas externas (`importado-${id}`, `membershipId`, `currentPlaceId`).
- `mestre-rpg-architecture` (v1.2): atualizado catálogo de rotas (`lugares`, `territorio`, `trabalho`, `civil`, `orgaos`, `corridas`), bibliotecas de domínio (`relogio-mundo`, `mundo-vivo`, `npc-lotes`) e telas do site (`Lugares`, `Civil`, `Orgaos`, `Territorio`, `Trabalho`, `Corridas`, `EquipamentoArmazem`).
- `AGENT_SKILLS_INVENTORY.md`: ajustada menção das migrações de arquitetura de 0061 para 0099.

### Added
- Skill `mestre-rpg-agent-workflow`: papéis, distribuição, paralelismo,
  handoffs, evidência e regra de integração dos agentes.

### Changed
- `CONTRIBUTING.md` separa regras canônicas de produto de fatos de
  implementação; divergências passam a ser registradas como bugs, não
  incorporadas como novas regras.
- `mestre-rpg-domain` documenta incompatibilidades encontradas no código
  consultado: classificação D10 por face natural e custo de Sangue que
  pode cair para zero por configuração ausente.
- `mestre-rpg-git-governance` remove a referência legada que sugeria
  branches pré-rebase e torna a proibição de rebase inequívoca.
- `mestre-rpg-database` atualiza o inventário para as 73 tabelas e as
  migrations até 0061 observadas na base consultada.
- `AGENT_SKILLS_INVENTORY.md` distingue as oito skills na proposta da
  instalação global anterior, que comprovadamente continha sete.
- Adiciona `scripts/validate-skills.mjs` e workflow GitHub Actions para
  validar metadados, licenças, versões e cobertura do inventário em PRs.
- `mestre-rpg-domain`: remove instrução D10 conflitante e explicita
  decisões canônicas de Caçadores & Caçados, Sangue/Poder, Mundo Vivo e
  separação entre morte mecânica e registro civil.
- `mestre-rpg-quality-gates`: exige prova vinculada ao SHA exato,
  homologação independente, classificação de falhas e validação da
  composição após mudança de base.
- `mestre-rpg-git-governance` e `mestre-rpg-realtime`: alinham
  integração e resolução de testes às regras confirmadas do projeto.
- README e inventário passam a listar oito skills exclusivas.

### Updated

- Atualiza as skills de arquitetura, tempo real e qualidade com o contrato transversal do Mundo Vivo, a referência de migrations e os gates temporais/visuais.
- Registra que commits na biblioteca não comprovam a instalação de novas versões em cada máquina ou agente.

### Notes

- Decisão do Dono em 30/11/2026: congelamento integral do Mundo Vivo, inclusive prazos `data_alvo`, sem catch-up na retomada. Relógio lógico persistido e migração dos acordos existentes continuam pendentes; `mundoVivoAtivo` não deve ser presumido implementado.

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
