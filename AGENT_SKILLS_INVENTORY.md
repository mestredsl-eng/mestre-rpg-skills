# Inventário de Agent Skills — Mestre RPG

Snapshot inicial da implantação: **2026-11-26**
Instalador: `skills` CLI **v1.9.0** (`npx skills`)
Escopo: **global** (`-g`), todos os agentes detectados (`-a '*'`)
Destino canônico: `~/.agents/skills/<nome>` (+ symlinks por agente)
Lock: `~/.agents/.skill-lock.json`

## 1. Skills públicas instaladas (25)

| # | Skill instalada | Cobre exigência | Repositório origem | Commit | Licença |
|---|---|---|---|---|---|
| 1 | `brainstorming` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 2 | `diagnosing-superpowers` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 3 | `dispatching-parallel-agents` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 4 | `executing-plans` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 5 | `finishing-a-development-branch` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 6 | `receiving-code-review` | **Code Review** | obra/superpowers | `22f0b463e7a5` | MIT |
| 7 | `requesting-code-review` | **Code Review** | obra/superpowers | `22f0b463e7a5` | MIT |
| 8 | `subagent-driven-development` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 9 | `systematic-debugging` | **Systematic Debugging** | obra/superpowers | `22f0b463e7a5` | MIT |
| 10 | `test-driven-development` | **TDD** | obra/superpowers | `22f0b463e7a5` | MIT |
| 11 | `using-git-worktrees` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 12 | `using-superpowers` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 13 | `verification-before-completion` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 14 | `writing-plans` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 15 | `writing-skills` | Superpowers | obra/superpowers | `22f0b463e7a5` | MIT |
| 16 | `react` | **React Best Practices** | danielteles/awesome-agent-skills | `2b817480020c` | CC-BY-4.0 |
| 17 | `styling-and-design-tokens` | **Frontend Design** *(substituição)* | danielteles/awesome-agent-skills | `2b817480020c` | CC-BY-4.0 |
| 18 | `accessibility` | **Frontend Design** *(substituição)* | danielteles/awesome-agent-skills | `2b817480020c` | CC-BY-4.0 |
| 19 | `architecture-and-design` | **Architecture and Design** | danielteles/awesome-agent-skills | `2b817480020c` | CC-BY-4.0 |
| 20 | `core-typescript` | **Core TypeScript** | danielteles/awesome-agent-skills | `2b817480020c` | CC-BY-4.0 |
| 21 | `e2e-testing` | **E2E Testing** | danielteles/awesome-agent-skills | `2b817480020c` | CC-BY-4.0 |
| 22 | `frontend-code-review` | **Code Review** (meta) | danielteles/awesome-agent-skills | `2b817480020c` | CC-BY-4.0 |
| 23 | `test-quality` | **Test Quality** | danielteles/awesome-agent-skills | `2b817480020c` | CC-BY-4.0 |
| 24 | `database-schema-reviewer` | **Database Schema** *(substituição)* | kvsankar/agent-reviewer-skills | `a1ddfd4dbe0d` | MIT |
| 25 | `playwright-test-reviewer` | **Playwright** *(substituição)* | kvsankar/agent-reviewer-skills | `a1ddfd4dbe0d` | MIT |

> **Atualização 2026-11-26 (validação):** `vercel-react-best-practices`
> e `web-design-guidelines` (vercel-labs/agent-skills, **sem LICENSE**)
> foram **removidas** e substituídas por `react`,
> `styling-and-design-tokens` e `accessibility` (CC-BY-4.0). Todas as
> 25 skills públicas agora têm licença MIT ou CC-BY-4.0.

### Commits completos

```
obra/superpowers                    22f0b463e7a5e579904dd6211a520321035526f7
danielteles/awesome-agent-skills    2b817480020ca1457f3c93b3509880f932a3cd01
kvsankar/agent-reviewer-skills      a1ddfd4dbe0dfe1fd254bf8d9e89dd607815af96
```

### Mapeamento exigência → skill (com substituições justificadas)

| Exigida | Instalada | Justificativa |
|---|---|---|
| Superpowers | 15 skills do pacote `obra/superpowers` | nome exato do repositório de origem indicado |
| Systematic Debugging | `systematic-debugging` | nome exato dentro do pacote |
| Test-Driven Development | `test-driven-development` | nome exato dentro do pacote |
| React Best Practices | `react` | substituída por licença (CC-BY-4.0); cobre convenções React — a ênfase performance da Vercel não existe mais, registrado como trade-off |
| Core TypeScript | `core-typescript` | nome exato |
| Architecture and Design | `architecture-and-design` | nome exato |
| Test Quality | `test-quality` | nome exato |
| E2E Testing | `e2e-testing` | nome exato (cobre Playwright/Cypress) |
| Database Schema | `database-schema-reviewer` | nenhum repo listado tem skill de *autoria* de schema; este é o reviewer de schema relacional mais próximo. Complementado pela skill exclusiva `mestre-rpg-database` |
| Frontend Design | `styling-and-design-tokens` + `accessibility` | substituídas por licença (CC-BY-4.0); cobrem tokens/CSS e WCAG 2.2 — mais alinhadas ao projeto que a antiga `web-design-guidelines` sem licença |
| Playwright | `playwright-test-reviewer` | reviewer de testes Playwright; `e2e-testing` já cobre autoria E2E com Playwright |
| Code Review | `requesting-code-review` + `receiving-code-review` (superpowers) + `frontend-code-review` (danielteles, meta-orquestrador) | cobre pedido, recebimento e revisão frontend orquestrada |

## 2. Skills exclusivas (8) — `mestredsl-eng/mestre-rpg-skills`

Repositório: **privado** `github.com/mestredsl-eng/mestre-rpg-skills`.
O inventário abaixo descreve as oito skills presentes nesta proposta
de repositório. **A implantação global comprovada é um snapshot anterior:**
o comando
`npx skills add mestredsl-eng/mestre-rpg-skills -g -a '*' -s '*'`
foi executado no commit `429bd4afa6204c454106136c9f6bd47800dfbdc3`
(2026-11-26), quando havia sete skills exclusivas. A nova
`mestre-rpg-agent-workflow` só pode ser contada como instalada nos
agentes depois de mesclar esta alteração e repetir/verificar a instalação
em cada ambiente. Não inferir que uma skill existente na branch da PR já
foi carregada pelos agentes.

| Skill | Caminho | Conteúdo |
|---|---|---|
| `mestre-rpg-domain` | `skills/mestre-rpg-domain/SKILL.md` | Regras Caçadores & Caçados: biblioteca por campanha, D10, iniciativa, HP/Vitalidade, pontos/XP, defeitos/poderes, Sangue, ficha, economia, autoridade do Mestre |
| `mestre-rpg-architecture` | `skills/mestre-rpg-architecture/SKILL.md` | Monorepo real: camadas servidor/site, portas, stack, fail-closed, chaves `__*`, migrations `0000–0061+` (confirmar última no código) e regra do Mundo Vivo |
| `mestre-rpg-database` | `skills/mestre-rpg-database/SKILL.md` | SQLite+Drizzle, migrações, backup/restauração, integridade, proibições destrutivas |
| `mestre-rpg-realtime` | `skills/mestre-rpg-realtime/SKILL.md` | Socket.IO: rooms, mesa/Internet, rate limit, barreira de restauração, OOC×diegético e contrato Mundo Vivo (com distinção de implementação pendente) |
| `mestre-rpg-ui-ux` | `skills/mestre-rpg-ui-ux/SKILL.md` | Terror & Mistério, tokens, telas por papel, mobile, WCAG |
| `mestre-rpg-git-governance` | `skills/mestre-rpg-git-governance/SKILL.md` | Convenções de branch/commit/PR/worktree + verificação obrigatória do GitHub |
| `mestre-rpg-agent-workflow` | `skills/mestre-rpg-agent-workflow/SKILL.md` | Papéis dos agentes, contratos de tarefa, paralelismo, handoffs e gates de integração |
| `mestre-rpg-quality-gates` | `skills/mestre-rpg-quality-gates/SKILL.md` | Escada Implementado→Entregue, comandos reais, evidências e SHA |


## 3. Agentes que receberam a instalação

**Escopo histórico:** a tabela abaixo registra a detecção feita no
ambiente em 2026-11-26; não é telemetria de execução nem prova de que
cada agente está ativo nesta sessão. Após o merge da oitava skill,
reinstalar e conferir os destinos em cada máquina/ambiente.

Instalação global com `-a '*'`: o instalador detectou e linkou para
**todos os agentes suportados na máquina** (~55 destinos universais em
`~/.agents/skills`, incluindo Devin, GitHub Copilot, Claude Code,
Cursor, Codex, Cline, Amp, Windsurf/Cascade e demais listados pelo
`skills`). Ver `npx skills list -g` para a lista vigente.

Observação: agentes que trabalham em **outros computadores** precisam
repetir a instalação — ver `installation/README.md`. Um commit posterior
na biblioteca não atualiza automaticamente cada ambiente; a instalação
de uma versão nova deve ser comprovada separadamente por máquina/agente.

## 4. Pendências e riscos conhecidos

1. ~~**`vercel-labs/agent-skills` não declara LICENSE**~~ **RESOLVIDO
   na validação (2026-11-26):** skills removidas do lock e substituídas
   por equivalentes CC-BY-4.0 (`react`, `styling-and-design-tokens`,
   `accessibility`). Nenhuma skill sem licença permanece instalada.
2. `danielteles/awesome-agent-skills` é **CC-BY-4.0** — exige
   atribuição (mantida nos arquivos SKILL.md originais e citada aqui).
3. `OpenWorkai/skills` foi investigado: expõe apenas um catálogo
   (`openwork-skills`) sem licença própria — **não utilizado**.
4. Substituições de Database Schema/Playwright são de *reviewer* (não
   de autoria) — mitigado pelas skills exclusivas do projeto. A
   cobertura de autoria E2E vem de `e2e-testing` (CC-BY-4.0).
