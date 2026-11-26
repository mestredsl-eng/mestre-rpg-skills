# Mestre RPG Skills — biblioteca oficial de conhecimento dos agentes

Repositório exclusivo do projeto **Mestre RPG** (`mestredsl-eng/mestreRPG`):
concentra as **Skills de agente** que orientam qualquer IA trabalhando
no projeto — Devin, Copilot, Windsurf, Claude, Codex e demais.

Este repositório é **independente** do código da aplicação. Ele não
modifica funcionalidades do jogo; é infraestrutura de conhecimento.

## Conteúdo

### Skills públicas (instaladas via `skills` CLI)

Veja `AGENT_SKILLS_INVENTORY.md` para a lista completa com origem,
versão (commit) e destino. Resumo das 12 obrigatórias:

| Skill exigida | Skill instalada | Origem |
|---|---|---|
| Superpowers | pacote completo (15 skills) | `obra/superpowers` |
| Systematic Debugging | `systematic-debugging` | `obra/superpowers` |
| Test-Driven Development | `test-driven-development` | `obra/superpowers` |
| React Best Practices | `vercel-react-best-practices` | `vercel-labs/agent-skills` |
| Core TypeScript | `core-typescript` | `danielteles/awesome-agent-skills` |
| Architecture and Design | `architecture-and-design` | `danielteles/awesome-agent-skills` |
| Test Quality | `test-quality` | `danielteles/awesome-agent-skills` |
| E2E Testing | `e2e-testing` | `danielteles/awesome-agent-skills` |
| Database Schema | `database-schema-reviewer` *(substituição)* | `kvsankar/agent-reviewer-skills` |
| Frontend Design | `web-design-guidelines` *(substituição)* | `vercel-labs/agent-skills` |
| Playwright | `playwright-test-reviewer` *(substituição)* | `kvsankar/agent-reviewer-skills` |
| Code Review | `requesting-code-review` + `receiving-code-review` + `frontend-code-review` | `obra/superpowers` + `danielteles/awesome-agent-skills` |

### Skills exclusivas (neste repositório)

| Skill | Escopo |
|---|---|
| `mestre-rpg-domain` | Regras reais de Caçadores & Caçados — biblioteca por campanha, D10, iniciativa, HP/Vitalidade, pontos/XP, defeitos/poderes, Sangue, ficha, economia |
| `mestre-rpg-architecture` | Monorepo real: servidor (Express+Socket.IO+Drizzle+SQLite) e site (React+Vite), camadas e limites |
| `mestre-rpg-database` | SQLite+Drizzle, migrações, backup/restauração, integridade |
| `mestre-rpg-realtime` | Socket.IO: rooms, eventos da mesa e Internet diegética, rate limit, barreira de restauração |
| `mestre-rpg-ui-ux` | Identidade Terror & Mistério, telas por papel, mobile, acessibilidade |
| `mestre-rpg-git-governance` | Branches, PRs, worktrees, verificação obrigatória do estado GitHub |
| `mestre-rpg-quality-gates` | Escada Implementado→Entregue, comandos de verificação, evidências |

## Instalação rápida

Pré-requisito: Node.js ≥ 20 e `npx` (o pacote `skills` é baixado sob
demanda — não precisa de instalação prévia).

```bash
# Skills públicas (global, todos os agentes detectados nesta máquina)
npx skills add obra/superpowers -g -a '*' -s '*'
npx skills add vercel-labs/agent-skills -g -a '*' -s vercel-react-best-practices -s web-design-guidelines
npx skills add danielteles/awesome-agent-skills -g -a '*' -s core-typescript -s architecture-and-design -s test-quality -s e2e-testing -s frontend-code-review
npx skills add kvsankar/agent-reviewer-skills -g -a '*' -s database-schema-reviewer -s playwright-test-reviewer

# Skills exclusivas (este repositório)
npx skills add mestredsl-eng/mestre-rpg-skills -g -a '*' -s '*'
```

Detalhes, escopo por projeto, atualização e troubleshooting:
[`installation/README.md`](installation/README.md).

## Estrutura

```
mestre-rpg-skills/
├── README.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── AGENT_SKILLS_INVENTORY.md     # inventário completo com versões
├── LICENSE                      # MIT
├── skills/                      # as 7 skills exclusivas
│   └── mestre-rpg-*/SKILL.md
├── references/                  # fontes de conhecimento do projeto
├── templates/                   # modelos úteis aos agentes
└── installation/                # guias de instalação/atualização
```

## Regras de contribuição

- Skills descrevem o **estado real** do código — nunca arquitetura ou
  regras imaginárias. Ao mudar o projeto, atualize a skill afetada.
- Toda skill precisa de `SKILL.md` com frontmatter `name` +
  `description` (gatilhos de uso).
- Nenhum segredo, dado de campanha ou credencial neste repositório.
- Veja `CONTRIBUTING.md`.
