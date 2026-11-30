# Inventário de Skills — Mestre RPG

Este inventário descreve as skills selecionadas para o projeto e o
histórico de suas origens. Para as skills exclusivas, a versão vigente
é a indicada no frontmatter do respectivo `SKILL.md`.

| # | Skill instalada | Cobre exigência | Repositório origem | Commit | Licença |
|---|---|---|---|---|---|
| 1 | `superpowers` | metodologia de desenvolvimento | `obra/superpowers` | registrado abaixo | MIT |
| 2 | `systematic-debugging` | depuração sistemática | `obra/superpowers` | registrado abaixo | MIT |
| 3 | `test-driven-development` | TDD | `obra/superpowers` | registrado abaixo | MIT |
| 4 | `react` | práticas React | `danielteles/awesome-agent-skills` | registrado abaixo | CC-BY-4.0 |
| 5 | `core-typescript` | TypeScript | `danielteles/awesome-agent-skills` | registrado abaixo | CC-BY-4.0 |
| 6 | `architecture-and-design` | arquitetura | `danielteles/awesome-agent-skills` | registrado abaixo | CC-BY-4.0 |
| 7 | `test-quality` | qualidade de testes | `danielteles/awesome-agent-skills` | registrado abaixo | CC-BY-4.0 |
| 8 | `e2e-testing` | testes E2E | `danielteles/awesome-agent-skills` | registrado abaixo | CC-BY-4.0 |
| 9 | `database-schema-reviewer` | revisão de schema | `kvsankar/agent-reviewer-skills` | registrado abaixo | MIT |
| 10 | `styling-and-design-tokens` | frontend design/tokens | `danielteles/awesome-agent-skills` | registrado abaixo | CC-BY-4.0 |
| 11 | `accessibility` | acessibilidade | `danielteles/awesome-agent-skills` | registrado abaixo | CC-BY-4.0 |
| 12 | `playwright-test-reviewer` | revisão Playwright | `kvsankar/agent-reviewer-skills` | registrado abaixo | MIT |

> As skills de origem sem licença declarada foram removidas da seleção.
> O histórico de substituição está documentado em
> `validation/RELATORIO_VALIDACAO.md`.

## Skills exclusivas do projeto

| Skill | Caminho | Conteúdo |
|---|---|---|
| `mestre-rpg-domain` | `skills/mestre-rpg-domain/SKILL.md` | Regras Caçadores & Caçados: biblioteca por campanha, D10, iniciativa, HP/Vitalidade, pontos/XP, defeitos/poderes, Sangue, ficha, economia, autoridade do Mestre |
| `mestre-rpg-architecture` | `skills/mestre-rpg-architecture/SKILL.md` | Monorepo real: camadas servidor/site, portas, stack, padrões fail-closed, chaves `__*`, migrations `0000–0061+` (confirmar última no código), Mundo Vivo |
| `mestre-rpg-database` | `skills/mestre-rpg-database/SKILL.md` | SQLite+Drizzle, migrações, backup/restauração, integridade, proibições destrutivas |
| `mestre-rpg-realtime` | `skills/mestre-rpg-realtime/SKILL.md` | Socket.IO: rooms, eventos mesa/Internet, rate limit, barreira de restauração, OOC×diegético e contrato Mundo Vivo |
| `mestre-rpg-ui-ux` | `skills/mestre-rpg-ui-ux/SKILL.md` | Terror & Mistério, tokens, telas por papel, mobile, WCAG e modernização estrutural gradual |
| `mestre-rpg-git-governance` | `skills/mestre-rpg-git-governance/SKILL.md` | Convenções de branch/commit/PR/worktree + verificação obrigatória do GitHub |
| `mestre-rpg-quality-gates` | `skills/mestre-rpg-quality-gates/SKILL.md` | Escada Implementado→Entregue, comandos reais, evidências/SHA, gates de sistemas temporais e comparação visual |

## Agentes que receberam a instalação

Instalação global com `-a '*'`: o instalador detectou e linkou para
**todos os agentes suportados na máquina** (~55 destinos universais em
`~/.agents/skills`, incluindo Devin, GitHub Copilot, Claude Code,
Cursor, Codex, Cline, Amp, Windsurf/Cascade e demais listados pelo
`skills`). Ver `npx skills list -g` para a lista vigente.

**Limite da evidência:** isto registra a instalação naquela máquina no
momento do relatório original. Não prova que todos os agentes remotos,
ambientes separados ou máquinas continuam atualizados após commits
posteriores neste repositório. Atualizações precisam de evidência por
ambiente.

## Histórico de origem e validação

Consulte `validation/RELATORIO_VALIDACAO.md` e os commits registrados
na primeira implantação para os detalhes de origem, licença, validação
TDD e instalação. Não interpretar esse histórico como prova de
instalação atualizada em todos os ambientes.
