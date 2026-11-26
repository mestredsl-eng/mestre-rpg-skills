# Instalação e compartilhamento das Skills — Mestre RPG

Este guia cobre **todos os agentes** que trabalham no projeto
(Devin, GitHub Copilot, Windsurf/Cascade, Claude Code, Codex, Cursor
e outros detectados pelo instalador `skills`).

## 1. Como o mecanismo funciona

O instalador oficial [`skills`](https://github.com/vercel-labs/skills)
(npm: `skills`, invocado via `npx skills`) gerencia Skills no formato
`SKILL.md` (Agent Skills). Ele:

- baixa o pacote do GitHub (ou usa caminho local),
- instala em um diretório canônico (`~/.agents/skills/<nome>` no
  global; `<projeto>/.agents/skills` ou equivalente no escopo de
  projeto),
- cria **symlinks** para o diretório de cada agente detectado
  (`~/.copilot/skills`, `.devin/skills`, `.claude/skills`, etc.),
- registra origem, commit e hash em `~/.agents/.skill-lock.json`
  (global) ou `skills-lock.json` (projeto).

Uma única instalação global (`-g`) já atende todos os agentes
detectados na máquina — foi o que fizemos na implantação inicial.

## 2. Instalação inicial (qualquer máquina/agente)

Requisitos: Node.js ≥ 18 com `npx`; acesso à internet para baixar os
pacotes públicos; permissão de escrita no home do usuário.

### 2a. Skills públicas — pacote completo

```bash
# Superpowers (metodologia: brainstorming, TDD, debugging, planos,
# worktrees, code review, verificação, escrita de skills)
npx skills add obra/superpowers -g -a '*' -s '*' -y

# TypeScript, arquitetura, React, qualidade de teste, E2E,
# design tokens e acessibilidade (tudo CC-BY-4.0)
npx skills add danielteles/awesome-agent-skills -g -a '*' \
  -s react -s core-typescript -s architecture-and-design -s test-quality \
  -s e2e-testing -s frontend-code-review \
  -s styling-and-design-tokens -s accessibility -y

# Revisão de banco e Playwright
npx skills add kvsankar/agent-reviewer-skills -g -a '*' \
  -s database-schema-reviewer -s playwright-test-reviewer -y
```

### 2b. Skills exclusivas do Mestre RPG

```bash
# Todas as 7 de uma vez (escopo global, todos os agentes)
npx skills add mestredsl-eng/mestre-rpg-skills -g -a '*' -s '*' -y

# Ou uma por vez, ex.:
npx skills add mestredsl-eng/mestre-rpg-skills -g -a '*' \
  -s mestre-rpg-domain -y
```

Sem GitHub auth: o repositório pode ser **público** para que qualquer
agente instale sem credenciais. Se preferir privado, cada máquina
precisa de `git`/credenciais ou token com leitura — documente a
escolha no onboarding do agente.

### 2c. Instalação por projeto (alternativa ao global)

Dentro de um clone do `mestre-rpg`:

```bash
cd mestre-rpg
npx skills add mestredsl-eng/mestre-rpg-skills -a '*' -s '*'
# gera skills-lock.json → commitável; restaure em outras máquinas com:
npx skills experimental_install
```

Use o escopo de projeto quando quiser que as skills viajem com o
repositório; use `-g` quando quiser disponibilidade em todos os
clones/worktrees da máquina.

## 3. Verificação

```bash
npx skills list -g          # lista instaladas + origem + agente
npx skills list             # escopo de projeto (dentro do repo)
```

Verifique que cada `SKILL.md` abre e que o agente detectou a skill
(ex.: no Devin, skills aparecem no bloco `available_skills`).

## 4. Atualização controlada

```bash
npx skills update -g            # atualiza todas as globais
npx skills update mestre-rpg-domain   # só uma skill
```

O lock (`~/.agents/.skill-lock.json` / `skills-lock.json`) registra o
commit de origem de cada skill — use-o para auditoria e rollback
(reinstale com `npx skills add <repo> -s <skill>` após checkout do
commit desejado, ou `experimental_install` com lock fixado).

## 5. Agentes e diretórios conhecidos

| Ambiente | Como recebe skills |
|---|---|
| Devin (CLI/Desktop) | `~/.agents/skills` universal + links; projeto: `.devin/skills` |
| Claude Code | `~/.claude/skills` (symlinks do instalador) |
| Windsurf | `~/.codeium/windsurf/skills` (symlinks) |
| GitHub Copilot | `~/.copilot/skills` — **não coberto pelo instalador**; usar junctions:
  `powershell -Command "Get-ChildItem ~\.agents\skills -Directory | % { New-Item -ItemType Junction -Path ~\.copilot\skills\$($_.Name) -Target $_.FullName }"` (ver `validation/RELATORIO_VALIDACAO.md`) |
| Cursor/Codex/Amp/Cline etc. | links automáticos do instalador (`-a '*'`) ou leitura do universal `~/.agents/skills` |

Se um agente não for detectado, instale apontando-o explicitamente:
`npx skills add <repo> -g -a <nome-do-agente> -s <skill>`.

## 6. Troubleshooting

- **`npx skills` baixa `skills@1.9.0` na primeira vez** — normal.
- **Symlinks no Windows:** o instalador cria symlinks; se o agente não
  ler, use `--copy` para copiar arquivos em vez de linkar.
- **Skill não aparece:** rode `npx skills list -g` e confira se o
  agente está na lista de destinos; reinstale com `-a <agente>`.
- **Versão antiga:** `npx skills update -g` ou reinstale o pacote.
- **Repo privado:** prefira `-g` com credencial git configurada, ou
  torne o repo público (ele contém só documentação de engenharia —
  nunca dados de campanha).

## 7. Inventário

Versões exatas (commit SHA) de cada skill instalada:
[`AGENT_SKILLS_INVENTORY.md`](../AGENT_SKILLS_INVENTORY.md).
