---
name: mestre-rpg-quality-gates
description: >-
  Critérios objetivos de qualidade do Mestre RPG: escada
  Implementado→Testado→Validado→Integrado→Entregue, comandos reais de
  build/teste/homologação, evidências reproduzíveis e SHA validado.
  Use antes de declarar qualquer tarefa concluída — escrever código
  não é concluir tarefa.
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.1"
---

# Mestre RPG — Quality Gates

## Escada de conclusão (obrigatória)

Nenhum agente declara "concluído" sem indicar o degrau atingido:

| Degrau | Significado | Evidência mínima |
|---|---|---|
| **Implementado** | código escrito | diff + arquivos tocados |
| **Testado** | verificações automatizadas do escopo passaram | saída dos comandos executados |
| **Validado** | comportamento confirmado em ambiente real (servidor+browser quando aplicável) | log/homologação reproduzível |
| **Integrado** | mergeado na branch alvo com CI verde | SHA merge + checks |
| **Entregue** | disponível ao usuário final | versão/PR/documentação |

"Escrevi o código" = Implementado. "Testei localmente" = Testado.
Nunca pular degraus nem apresentar um como outro.

## Comandos de verificação (raiz do mestre-rpg)

```bash
npm install                 # workspaces (servidor + site)
npm run build               # tsc servidor + tsc -b & vite build do site
npm run dev                 # API 3001 + Vite 5173 (dev)
npm start                   # produção local (site/dist servido pela API)
npm run db:migrate          # migrações pendentes
npm run db:generate -w servidor   # gerar migration após mudar schema.ts
```

Testes unitários do servidor (`tsx --test`, um por arquivo):

```bash
npm run test:iniciativa -w servidor
npm run test:regua      -w servidor
npm run test:d10        -w servidor
npm run test:guildas-guarda -w servidor
npm run test:backup-contrato -w servidor
npm run test:comercio   -w servidor
# qualquer arquivo: npx tsx --test servidor/testes/<nome>.test.ts
```

Scripts de raiz para domínios específicos: `test:rate-limit-socket`,
`test:rate-limit-socket-e2e`, `test:realtime-paginas`,
`test:sessao-numero`, `test:sessoes-conta`, `test:sessoes-e2e`,
`test:ajuda-contextual`, `test:guildas-guarda`.

Homologações E2E/homologação visual (Playwright, `.mjs` na raiz):
`homologacao-*.mjs` e `teste-*.mjs` — cada arquivo cobre um domínio
(ex.: `teste-integridade-sqlite.mjs`, `teste-internet-e2e.mjs`,
`teste-ficha-cacadores.mjs`, `homologacao-mesa.mjs`,
`homologacao-dados3d.mjs`, `homologacao-nevoa.mjs`,
`homologacao-compras-vendas.mjs`, `homologacao-validacao-ficha.mjs`,
`homologacao-155-w.mjs`…). Executar as do escopo alterado; para
regressão ampla, consultar `_run-suites.sh` e `package.json`.

## Gates por tipo de mudança

| Mudança | Gates mínimos |
|---|---|
| `servidor/src/lib/*` | `npm run build` + `tsx --test` do módulo + `teste-*.mjs` do domínio |
| `servidor/src/routes|sockets` | build + testes do domínio + homologação socket/E2E relevante |
| `site/src/*` | `npm run build` (tsc -b pega tipos) + homologação visual/funcional da tela |
| `servidor/src/db/schema.ts` ou `migrations/` | `db:generate` + `db:migrate` em banco de teste + `teste-integridade-sqlite.mjs`/`teste-backup-pre-migration.mjs` |
| Regras do jogo (`regras.ts`, `progressao.ts`, `vida.ts`, `d10.ts`) | testes de unidade do motor + suíte de regras da campanha (`teste-regras.mjs`, `teste-d10*.mjs`, `teste-progressao-xp.mjs`…) |
| Sistemas temporais/autônomos | matriz campanha × sessão × processo; pausa/retomada; reinício; ausência de catch-up; concorrência e atomicidade no ponto de mutação |
| Qualquer PR | CI verde + evidência + SHA |

## Regras invioláveis

1. **Evidência reproduzível:** registrar comando exato + resultado
   (colar saída relevante ou caminho de log em `_evidencias/`).
2. **SHA validado:** todo relatório de conclusão cita o commit testado
   (`git rev-parse HEAD`) — não o SHA de outra branch/relatório.
3. **Regressão:** mudança em módulo compartilhado (`ficha.ts`,
   `regras.ts`, `io.ts`, `schema.ts`) exige suíte adjacente, não só o
   teste novo.
4. **Banco:** migração nova → validar backup pré-migration e
   restauração; nunca declarar OK sem `db:migrate` limpo.
5. **Mobile/a11y:** mudança visual exige desktop/tablet/mobile,
   navegação por teclado, foco visível, nomes acessíveis, contraste
   WCAG AA e `prefers-reduced-motion`. As skills públicas instaladas
   de referência são `styling-and-design-tokens` e `accessibility`
   (além de `e2e-testing` para automação); não referenciar
   `web-design-guidelines`, que foi removida da seleção do projeto.
6. **Comparação visual #132:** na modernização do shell/telas, guardar
   baseline "antes" e capturas "depois" no mesmo SHA, nos viewports
   1366×768, 768×1024 e 390×844. Verificar overflow, hierarquia,
   densidade, navegação e preservação dos fluxos; não aceitar apenas
   mudança de cor, borda, sombra ou imagem como redesign estrutural.
7. **Concorrência:** fluxos com saldo/estoque/convite/transferência →
   testes de corrida existentes como referência
   (`teste-autorizacao-concorrencia.mjs`, `teste-pontos-concorrencia.mjs`,
   `teste-financeiro-atomico.mjs`).
8. **Falha não é conclusão:** se um gate falhar, reportar o estado
   real (Implementado/Testado-parcial) e o bloqueio — nunca omitir.

## Definition of Done (resumo)

- [ ] Diff revisado (self-review ou `requesting-code-review`)
- [ ] `npm run build` verde no SHA validado
- [ ] Testes do escopo executados e passando (saída registrada)
- [ ] Homologação/E2E quando a mudança toca UX, socket ou persistência
- [ ] Sem alteração fora do escopo da issue
- [ ] Banco íntegro; nenhuma perda de dados
- [ ] Relatório final com: degrau alcançado, comandos rodados, SHA,
      pendências
