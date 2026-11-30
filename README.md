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
| React Best Practices | `react` | `danielteles/awesome-agent-skills` |
| Core TypeScript | `core-typescript` | `danielteles/awesome-agent-skills` |
| Architecture and Design | `architecture-and-design` | `danielteles/awesome-agent-skills` |
| Test Quality | `test-quality` | `danielteles/awesome-agent-skills` |
| E2E Testing | `e2e-testing` | `danielteles/awesome-agent-skills` |
| Database Schema | `database-schema-reviewer` *(substituição)* | `kvsankar/agent-reviewer-skills` |
| Frontend Design | `styling-and-design-tokens` + `accessibility` *(substituição)* | `danielteles/awesome-agent-skills` |
| Playwright | `playwright-test-reviewer` *(substituição)* | `kvsankar/agent-reviewer-skills` |
| Code Review | `requesting-code-review` + `receiving-code-review` + `frontend-code-review` | `obra/superpowers` + `danielteles/awesome-agent-skills` |

> Licenciamento: `vercel-labs/agent-skills` não declara LICENSE e foi
> **substituído** por equivalentes CC-BY-4.0 (ver
> `validation/RELATORIO_VALIDACAO.md` §3). Todas as 25 skills públicas
> instaladas têm licença MIT ou CC-BY-4.0.

### Skills exclusivas (neste repositório)

| Skill | Escopo |
|---|---|
| `mestre-rpg-domain` | Regras reais de Caçadores & Caçados — biblioteca por campanha, D10, iniciativa, HP/Vitalidade, pontos/XP, defeitos/poderes, Sangue, ficha, economia |
| `mestre-rpg-architecture` | Monorepo real: servidor (Express+Socket.IO+Drizzle+SQLite) e site (React+Vite), camadas, limites e regra transversal do Mundo Vivo |
| `mestre-rpg-database` | SQLite+Drizzle, migrações, backup/restauração, integridade |
| `mestre-rpg-realtime` | Socket.IO: rooms, mesa/Internet, rate limit, barreira de restauração e ciclo de vida do Mundo Vivo |
| `mestre-rpg-ui-ux` | Identidade Terror & Mistério, telas por papel, mobile e acessibilidade |
| `mestre-rpg-git-governance` | Branches, PRs, worktrees, verificação obrigatória do estado GitHub |
| `mestre-rpg-agent-workflow` | Papéis PAI/FILHO/INTERMEDIÁRIO, gerentes, contratos de tarefa e integração por SHA |
| `mestre-rpg-quality-gates` | Escada Implementado→Entregue, build/testes, evidências/SHA, gates temporais e comparação visual |


## Instalação rápida

Pré-requisito: Node.js ≥ 20 e `npx` (o pacote `skills` é baixado sob
demanda — não precisa de instalação prévia).

```bash
# Skills públicas (global, todos os agentes detectados nesta máquina)
npx skills add obra/superpowers -g -a '*' -s '*'
npx skills add danielteles/awesome-agent-skills -g -a '*' -s react -s core-typescript -s architecture-and-design -s test-quality -s e2e-testing -s frontend-code-review -s styling-and-design-tokens -s accessibility
npx skills add kvsankar/agent-reviewer-skills -g -a '*' -s database-schema-reviewer -s playwright-test-reviewer

# Skills exclusivas (este repositório)
npx skills add mestredsl-eng/mestre-rpg-skills -g -a '*' -s '*'
```

Detalhes, escopo por projeto, atualização e troubleshooting:
[`installation/README.md`](installation/README.md).

**Importante:** um commit neste repositório atualiza a biblioteca de
referência; ele não prova que cada agente ou máquina recebeu a nova
versão. Registrar instalações/atualizações por ambiente somente quando
houver evidência verificável naquele ambiente.

## Estrutura

```
mestre-rpg-skills/
├── README.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── AGENT_SKILLS_INVENTORY.md     # inventário completo com versões
├── LICENSE                      # MIT
├── skills/                      # as 8 skills exclusivas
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
- Registrar separadamente decisão de produto, contrato proposto e
  comportamento já implementado; não antecipar helper/feature ainda
  não integrado.
- Nenhum segredo, dado de campanha ou credencial neste repositório.
- Veja `CONTRIBUTING.md`.
