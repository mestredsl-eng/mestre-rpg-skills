---
name: mestre-rpg-git-governance
description: >-
  Governança Git/GitHub do Mestre RPG: convenções de branches e commits,
  PRs, worktrees e clones paralelos, verificação obrigatória do estado
  real do GitHub antes de qualquer ordem dependente de branches/SHAs,
  integração de trabalho paralelo e prevenção de conflitos. Use antes
  de commitar, abrir PR, integrar branches ou executar tarefas que
  assumam estado de repositório.
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.2"
---

# Mestre RPG — Governança Git

## REGRA OBRIGATÓRIA

**Antes de dar qualquer ordem de execução que dependa do estado do
GitHub, verificar o estado real**: `git fetch`, branches locais e
remotas, SHAs, PRs abertos/mergeados, diffs, checks de CI e
dependências entre PRs. Não confiar cegamente em relatórios antigos de
agentes — revalidar sempre. Estado observado em 2026-11-26 pode estar
desatualizado amanhã.

## Convenções observadas no repositório

- **Remote:** `origin = github.com/mestredsl-eng/mestreRPG`.
- **Commits:** conventional commits em pt-BR com escopo e issue:
  `feat(personagens): …`, `fix(internet): …`, `test(#205): …`,
  `docs(changelog): …`, `chore/`, `ci/`, `audit/`.
- **Branches:** `main` é a base. Prefixos frequentes:
  `feat/issue-NNN-*`, `fix/*`, `test/issue-NNN-*`, `chore/*`, `ci/*`,
  `docs/*`, `audit/*`, `backup/*`, `integration/*`, `release/*`,
  `merge/*`, `sync-*`, `pr-NNN`.
- **PRs:** merge commits (`Merge pull request #N from …`), corpo
  referencia issues; trabalho frequentemente empilhado
  (`*-on-*`, `rel363-merge`, branches de integração).
- **Worktrees/clones paralelos:** o projeto usa MUITOS worktrees —
  clones `mestre-NNN-*` em `~/OneDrive/Documentos/GitHub/` e
  worktrees efêmeros em `%TEMP%` (`audit-*`, `wt-*`, `pr*`, `sim-*`,
  `iNNN-*`). Ver `git worktree list` antes de assumir que um caminho
  é "o" repositório.

## Fluxo recomendado

1. `git fetch origin --prune` e `git status` — nunca operar sobre
   árvore suja sem entender o WIP (`_wip/`, `site/_wip`,
   `servidor/_wip` existem e não são lixo).
2. Crie branch própria a partir de `origin/main` atualizado
   (`feat/issue-NNN-descricao`), ou use worktree isolado quando houver
   trabalho paralelo de outros agentes.
3. Commits pequenos e atômicos, mensagem no padrão do histórico.
4. Push + PR para `main`; aguardar checks de CI
   (`.github/workflows/ci.yml`, `ci-*.yml`, `assistente-dev.yml`).
5. **Nunca force-push nem rebaseie branches de trabalho.** Não
   reescreva histórico de `main` ou de branches de outros agentes.
   Atualize branch dependente por merge explícito de `origin/main`
   e valide novamente a árvore composta. Branches `backup/*` são
   snapshots de segurança, não autorização para rebase; não as apague
   enquanto forem referenciadas por uma operação em andamento.

## Trabalho paralelo entre agentes

- Cada agente trabalha em **branch/worktree própria**; integração só
  via PR mergeado.
- Antes de integrar: verificar ancestralidade
  (`git merge-base`, `git log origin/main..HEAD`), diffs nos mesmos
  arquivos (`git diff --name-only`) e checks verdes.
- PRs empilhadas são comuns: quando a dependência mergear, fazer merge
  explícito de `origin/main` atualizado na branch dependente; registrar
  a cadeia no corpo do PR e repetir os gates sobre a árvore composta.
  Não usar rebase para sincronizar branches de trabalho.
- Não commitar artefatos de homologação (`_evidencias/` pode ser
  evidência, mas logs `_*.log`, `nul`, dumps soltos já poluem o
  working tree — seguir `.gitignore` e o padrão do repo).
- `skills-lock.json`/skills: instalações de skills são locais ao
  ambiente do agente — não misturar com branches de produto.

## CI

Workflows ativos: `ci.yml`, `ci-mestre-voice.yml`,
`ci-preferencias-visual.yml`, `ci-progressao.yml`,
`assistente-dev.yml` (build + relatório em PR/push/schedule).
Node 24 no CI; `npm ci` + `npm run build` são o gate mínimo.

## Checklist pré-PR

- [ ] `git fetch` + branch baseada em `origin/main` recente
- [ ] Escopo da issue respeitado (não "aproveitar" para refatorar)
- [ ] `npm run build` verde; testes do domínio afetado executados
- [ ] Banco: nenhuma migration destrutiva; `db:migrate` testado se
      houver `servidor/migrations` novo
- [ ] SHA do commit validado anotado no PR/relatório
- [ ] Nenhum segredo/dado de `banco/`, `configuracao/`, `backups/`


## Regras de integração e autonomia (decisão do dono)

- Não fazer force-push nem rebase de branches de trabalho. Preservar
  histórico; atualizar branches dependentes por merge explícito quando
  necessário, e validar a árvore resultante.
- PR pronto significa: diff revisado, testes independentes concluídos,
  revisões obrigatórias aprovadas e checks requeridos verdes no SHA exato.
  Com todos esses critérios satisfeitos, fazer merge imediatamente sem
  pedir uma segunda autorização.
- Pausar somente diante de falha real, conflito, risco de perda/corrupção
  de dados, mudança de produto ou decisão que pertença ao dono.
- Enquanto CI executa, distribuir trabalho independente e seguro. Não
  deixar agentes parados nem criar trabalho duplicado só para ocupar
  capacidade.
- Não aceitar relatório de CI/revisão/teste de SHA anterior como evidência
  do head atual. Se head ou base mudar, validar novamente o commit e a
  composição que será integrada.
