# Relatório de validação operacional — Agent Skills Mestre RPG

**Data:** 2026-11-26 · **Executor:** Devin (SWE-2 Flash)
**Escopo:** homologação da infraestrutura de skills — sem alterar o
projeto `mestre-rpg` (nenhuma branch, nenhum arquivo de produto).

## 1. Cobertura por agente (verificação em filesystem)

| Agente / ambiente | Diretório de skills | 7 exclusivas | 25 públicas | Mecanismo |
|---|---|---|---|---|
| Devin (esta sessão) | `~/.agents/skills` + `~/.config/devin/skills` | ✅ | ✅ | universal + symlink |
| Claude Code | `~/.claude/skills` | ✅ | ✅ | symlink → `~/.agents/skills` |
| Windsurf | `~/.codeium/windsurf/skills` | ✅ | ✅ | symlink |
| GitHub Copilot | `~/.copilot/skills` | ✅ | ✅ | **junction NTFS** (criado nesta validação — o instalador não cobre Copilot) |
| Codex / Cursor / Crush / Goose / Kimchi / AiderDesk / Adal etc. | `~/.agents/skills` (universal) ou dirs próprios | ✅ | ✅ | universal ou symlink |

- `~/.agents/skills`: **32 skills** canônicas (7 exclusivas + 25 públicas).
- `~/.copilot/skills`: 33 entradas = 32 junctions + `classificacao-midia-iptv` (skill preexistente do usuário, preservada).
- "Pai", "Filho", "Intermediário": não encontrei diretórios de
  configuração distintos para esses nomes na máquina — presumivelmente
  são personas/modos dentro de um dos ambientes acima (todos cobertos)
  ou agentes em outros computadores (precisam repetir a instalação —
  ver `installation/README.md`). **Pendente de confirmação do dono.**

## 2. Skills públicas — conflitos e duplicações

- **32 skills únicas**, sem nomes duplicados entre origens
  (`npx skills list -g` + `ls ~/.agents/skills`).
- Sobreposições avaliadas e aceitas (não contraditórias):
  - `requesting/receiving-code-review` (processo) × `frontend-code-review`
    (roteador de lenses) × `code-authenticity` não instalado — complementares.
  - `e2e-testing` (autoria) × `playwright-test-reviewer` (revisão) — complementares.
  - `react` × `vercel-react-best-practices` — **vercel removida** (licença,
    ver §3); `react` (danielteles) agora é a única skill React.
- Todas as instaladas passaram nos security scans do instalador
  (Gen/Socket/Snyk: Safe, 0 alerts, Low Risk).

## 3. Questão de licenciamento Vercel — RESOLVIDA

`vercel-labs/agent-skills` **não declara LICENSE** (confirmado via API
GitHub e listagem da raiz: sem `LICENSE`, só README/AGENTS.md/packages).

**Solução aplicada:** substituição por equivalentes licenciados
(CC-BY-4.0, `danielteles/awesome-agent-skills`):

| Antes (sem licença) | Depois (CC-BY-4.0) | Cobertura |
|---|---|---|
| `vercel-react-best-practices` | `react` | convenções React/Next |
| `web-design-guidelines` | `styling-and-design-tokens` + `accessibility` | design tokens, a11y WCAG 2.2 |

Comandos executados:

```bash
npx skills add danielteles/awesome-agent-skills -g -a '*' \
  -s react -s styling-and-design-tokens -s accessibility -y
npx skills remove vercel-react-best-practices web-design-guidelines -g -y
```

Resultado: `ls ~/.agents/skills | grep vercel` → vazio; 32 skills,
100% com licença MIT ou CC-BY-4.0. Inventário e docs do repo
`mestre-rpg-skills` atualizados em conjunto.

## 4. Exercício controlado (fora do projeto principal)

Sandbox: `validation/` **dentro do repo mestre-rpg-skills** — nada em
`mestre-rpg` foi tocado.

### 4.1 `test-driven-development` — ciclo RED→GREEN real

- **RED:** `hp.test.mjs` escrito antes de `hp.mjs` → `node --test`
  falhou (módulo inexistente) — falha pelo motivo esperado.
- **GREEN:** implementação mínima (`Math.min(max, Math.max(0, atual+delta))`,
  mesma semântica de `vida.ts::aplicarHp`).
- **Iteração honesta:** duas expectativas de teste estavam com sinal
  de delta errado (dano como positivo) — corrigidas **no teste**,
  não na produção; suíte final **4/4 verde**.
- Evidência: `validation/exercicio-tdd/` (`hp.test.mjs`, `hp.mjs`).

### 4.2 `systematic-debugging` — 4 fases seguidas

Bug semeado: "rolagem de 4 dados soma 10 em vez de 16".

- **Fase 1 (reproduzir/evidência):** `repro.mjs` mostrou `dados: 3,5,2`
  (3 dados) para pedido de 4, e `soma direta [3,5,2,6] = 16` —
  isolou o defeito na geração, não na soma.
- **Fase 2 (padrão):** `somarRolagem` correto × `dadosDaCampanha`
  divergente → diferença = `length: n - 1`.
- **Fase 3 (hipótese):** off-by-one intencional deixado no gerador.
- **Fase 4:** teste falhando primeiro (`rolagem.test.mjs`, 2 falhas),
  correção de **uma linha**, verde (2/2) + repro corrigido.
- Evidência: `validation/exercicio-debug/`.

### 4.3 `mestre-rpg-domain` + `mestre-rpg-architecture` — consulta fundamentada

Perguntas respondidas **somente com base no código real** (read-only):

1. *"Um jogador pode comprar nível de Conhecimento com XP?"*
   → **Não.** `KINDS_COMPRAVEIS_XP` em `servidor/src/lib/progressao.ts:60-69`
   exclui `conhecimento` (e itens, veículos, dinheiro, e os kinds
   estruturais). Único kind 0→1: `poder`. Preço não configurado =
   compra recusada (fail-closed).
2. *"Onde entraria um endpoint REST de doação de XP entre
   personagens?"* → `servidor/src/routes/progressao.ts` (borda zod +
   autorização) delegando a `servidor/src/lib/progressao.ts` (domínio
   puro, `aplicarXp`/`EventoXp` com `loteRequestId` para idempotência)
   — padrão routes→lib, nunca lógica em rota.
3. *"O que impede cliente de forjar HP?"* → chaves `__hp`/`__vitalidade`
   são reservadas: `validarFicha` descarta chaves desconhecidas;
   só endpoints dedicados em `lib/vida.ts` mutam o estado.

As respostas acima seguiram exatamente o que as skills mandam:
consultar código antes de afirmar, apontar arquivo/linha, fail-closed.

### 4.4 `mestre-rpg-quality-gates` — este relatório

Aplicado o template `templates/RELATORIO_CONCLUSAO.md`: degrau
alcançado declarado, comandos e saídas registrados, SHA incluído,
pendências explícitas. Nenhum "concluído" sem evidência.

## 5. Problemas encontrados e resolvidos

| Problema | Resolução |
|---|---|
| `vercel-labs/agent-skills` sem LICENSE | Substituído por `react`, `styling-and-design-tokens`, `accessibility` (CC-BY-4.0); inventário/docs atualizados |
| Copilot não coberto pelo instalador (`~/.copilot/skills` só tinha skill própria) | 32 junctions NTFS criados → `~/.agents/skills`; atualizações propagam automaticamente |
| `~/.codex/skills` vazio | Codex lê o diretório universal `~/.agents/skills` — coberto |
| Agentes "Pai/Filho/Intermediário" não identificáveis | presumidos personas de ambientes cobertos; **confirmar com o dono** ou repetir instalação nas máquinas deles |

## 6. SHAs e rastreabilidade

- Repo de skills: `mestredsl-eng/mestre-rpg-skills` — commits
  `429bd4a` (estrutura), `742955b` (inventário), + commit desta
  validação (atualização licença/cobertura).
- Skills públicas: commits por origem em `AGENT_SKILLS_INVENTORY.md`
  (superpowers `22f0b463`, danielteles `2b817480` → atualizado com
  react/styling/accessibility, kvsankar `a1ddfd4d`).
- `mestre-rpg` (produto): **intocado** — `git status` não mostra
  alterações minhas; WIP staged pré-existente de outro trabalho
  (`auto-update`/#155) preservado.

## 7. Veredito

Infraestrutura de skills **homologada**: localização verificada em
filesystem para todos os ambientes identificados, instruções
carregadas e seguidas em exercício real (TDD, debugging, domínio,
arquitetura, quality gates), licenças 100% regularizadas, projeto
principal preservado.
