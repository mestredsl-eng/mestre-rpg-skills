---
name: mestre-rpg-domain
description: >-
  Regras reais do sistema de RPG do Mestre RPG (Caçadores & Caçados):
  biblioteca de regras por campanha, dados D10, iniciativa d20, HP e
  Vitalidade, pontos de criação e XP/Merit, defeitos e poderes, pontos
  de Sangue, ficha dinâmica e autoridade narrativa do Mestre. Use ao
  implementar ou revisar qualquer funcionalidade que toque regras,
  personagens, progressão, mesa ou economia do jogo — nunca invente
  classes, atributos, perícias ou progressões paralelas.
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.0"
---

# Mestre RPG — Domínio (Caçadores & Caçados)

## Princípio fundamental

O Mestre RPG **não tem classes, atributos ou perícias fixas**. O jogo é
um "sistema de RPG livre": cada campanha carrega sua própria
**biblioteca de regras** (`rule_sets` + `rule_definitions` no banco),
definida pelo Mestre. Todo elemento de regra tem um `kind`:

`atributo`, `talento`, `habilidade`, `conhecimento`, `profissao`,
`especializacao`, `vantagem`, `defeito`, `poder`, `disciplina`,
`pericia`, `caracteristica`, `item`, `veiculo`, `dinheiro`.

**REGRA DE OURO:** nunca invente regras. Se a informação estiver
ausente ou contraditória, consulte o código-fonte e a documentação do
repositório `mestre-rpg` e peça esclarecimento ao dono. O servidor é a
autoridade — o cliente nunca decide regra.

## Fontes autoritativas no código

| Assunto | Arquivo |
|---|---|
| Schema de regras da campanha (configRegrasSchema) | `servidor/src/lib/regras.ts` |
| Estrutura e validação da ficha | `servidor/src/lib/ficha.ts` |
| Motor de pontos de criação | `servidor/src/lib/ficha.ts` (`calcularPontos`), `regras.ts` (`validarRegras`, `custosSelecao`) |
| Progressão XP/Merit | `servidor/src/lib/progressao.ts` |
| Dados D10 | `servidor/src/lib/d10.ts` |
| Iniciativa | `servidor/src/lib/iniciativa.ts` |
| HP e Vitalidade | `servidor/src/lib/vida.ts` |
| Defeitos na mesa | `servidor/src/lib/defeitos.ts` |
| Pontos bônus do mestre | `servidor/src/lib/pontos.ts` |
| Pontos de Sangue | `servidor/src/lib/sangue.ts`, `sangue-acoes.ts` |
| Régua de distância (VTT) | `servidor/src/lib/regua.ts` |

## Dados D10 (Issue #147 — convenção oficial)

- Sorteio interno produz **1–10**; a face exibida separa valor interno
  de apresentação.
- Interno **10 → face "0" → ACERTO CRÍTICO** (sempre sucesso, soma 10).
- Interno **1 → ERRO CRÍTICO** (sempre falha, mesmo com mínimo = 1).
- Internos 2–9 → sucesso quando `valor >= mínimo da campanha`.
- Mínimo configurável em `configRegras.dados.d10SucessoMinimo`
  (padrão `6`, faixa válida 2–10).
- `avaliarD10(resultados, minimo)` retorna avaliação por dado, contagem
  de sucessos/falhas. Use `facesExibidasD10`/`resumoFacesD10` para o
  chat — nunca exponha o valor interno 10 como "10" na UI.

## Iniciativa

`calcularIniciativa` rola **d20** (1–10 dados por ator, validado),
ordena por total decrescente com desempate por nome (pt-BR) e `atorId`.
Não confundir com o pool D10 da ficha.

## Pontos de criação (ficha)

- `estrutura.pontos` define `habilitado`, `pontosIniciais`, `pools[]`
  e `custos{}` (tabelas progressivas por semântico).
- Custo por campo: `custoPontos` (fixo) ou `custoProgressivo` /
  `custos[semantico]` (progressivo, prioridade). `custoPontos` do
  **elemento de regra** sobrescreve o do campo.
- Níveis financiados por XP (`__xp.financiado`) **não** consomem pontos
  de criação — cada transição financiada é excluída individualmente.
- Custos negativos concedem pontos (ex.: defeito com custo −1 = +1 pt).
- `__pontos` (chave reservada em `characters.data`): bônus individual
  do mestre, histórico e **selo** — após aprovado, o jogador não altera
  campos que mudem o total de pontos. Só o mestre altera pontos.

## Progressão — XP/Merit (`__xp`)

- Moeda **separada** dos pontos de criação, em `characters.data.__xp`
  (`saldo`, `historico` append-only com âncora de truncamento,
  `financiado`).
- Kinds compráveis por XP: `atributo`, `talento`, `habilidade`,
  `especializacao`, `defeito`, `disciplina`, `pericia`, `poder`.
  Itens, veículos, dinheiro, conhecimentos e kinds estruturais
  (`caracteristica`, `profissao`, `vantagem`) **não** evoluem por XP.
- Único kind adquirível do zero (0→1) por XP: `poder`.
- Preço do próximo nível **reusa as mesmas tabelas** do motor de
  pontos — nunca tabela paralela. Preço não configurado → compra
  recusada (fail-closed, nunca zero inventado).
- Compra validada por `validarRegras` completo; erros de pool de
  pontos de criação são ignorados (XP substitui aquele incremento).

## HP e Vitalidade

- HP máximo = `hp.base + atributo × hp.porNivel` (padrão 100 + 20/nível);
  atributo resolvido por `hp.campoId` ou `hp.semantico`.
- Estado em `__hp`/`__vitalidade` (chaves reservadas — PATCH da ficha
  nunca as altera; só endpoints dedicados).
- Vitalidade: escala ordenada configurável (`nome`, `penalidadeDados`,
  `bloqueiaAcoes`); padrão Escoriado→Incapacitado. `penalidadeDados`
  remove dados da rolagem; `bloqueiaAcoes` impede ações do jogador
  (mestre autoriza exceção).
- Conversão de ferimentos opcional: HP restante cruzando limiar
  percentual sobe a Vitalidade — **só para cima**; recuperar HP nunca
  reduz Vitalidade.
- Privacidade: HP/Vitalidade de NPC passam por visão filtrada —
  atributo privado nunca vaza pelo máximo, atual ou histórico
  (`vidaParaFicha`).

## Defeitos, poderes e relações

- `poderes.limitePoderes` (padrão 1), `exigirDefeito`,
  `limiteDefeitos` — configuráveis por campanha.
- `selecao_nivel` liga campo a elemento com níveis graduados; custo por
  nível pode ser negativo (concede pontos).
- Pontos de Sangue (`sangue.habilitado`, default **off**): bloco
  aditivo com capacidade, naturezas (rótulos livres da campanha) e
  recuperação canônica `descansar`/`alimentar`. Fail-closed: natureza
  sem mapeamento é desconhecida; configuração parcial é rejeitada.
  Custo de ativação de poder por `key` no ruleset — campo sem entrada
  = gratuito; negativo/NaN rejeitado.
- Exceção estreita: `config.sangue.campoCapacidadeId` permite compra de
  XP do nível de capacidade — somente quando o vínculo escreve
  exatamente naquele campo (`excecaoCapacidadeSangueDe`).

## Ficha de personagem

- Estrutura JSON versionada em `sheet_versions.structure`
  (`estruturaFichaSchema`): seções (com `parentId` para subseções) e
  campos de 14 tipos (`TIPOS_CAMPO`), incluindo `calculado` (fórmulas)
  e `tabela` (registros repetíveis).
- Toda ficha define por campo: `visibilidade` (`todos`, `dono_mestre`,
  `mestre`, `selecionados`), `editavelPor` (`jogador`, `mestre`,
  `ambos`), `semantico`, vínculo `regra`/`regraKind` com a biblioteca.
- Chaves `__*` são **reservadas** a metadados internos (`__xp`,
  `__hp`, `__vitalidade`, `__pontos`) — IDs de campo nunca começam com
  `__`; `validarFicha` descarta chaves desconhecidas.
- Formatação numérica brasileira: `parseNumeroBR` tolera legados
  (`"1.111,11"`).

## Economia e patrimônio

- `configRegras.financeiro`: moeda principal, casas decimais, saldo
  negativo permitido, PIX/compra-venda fictícios, moedas
  secundárias com conversão, fatura de cartão.
- Carteira = tabela semântica `moeda`: `saldo inicial + entradas −
  saídas` (calculado, nunca armazenado como saldo corrido).
- `configRegras.patrimonio`: peso, permissões granulares do jogador
  (adicionar/remover itens, editar equipamentos/veículos/contas,
  compra/venda, PIX) — o backend é sempre a autoridade.
- `configRegras.internet`: gate diegético — perícia em grupo A **ou**
  B (nível ≥ 1) **e** item dispositivo físico no patrimônio.

## Autoridade narrativa do Mestre

- Papéis por campanha: `mestre`, `jogador`, `espectador` — validados no
  servidor em cada operação.
- O Mestre decide: aprova personagens, aplica dano/recuperação,
  autoriza ações bloqueadas, gerencia pontos, revela/esconde NPCs e
  controla a névoa de guerra.
- Espectador acompanha sem personagem; permissões individuais.
- Nada no cliente é confiável: toda mutação de estado passa por rota
  ou socket handler que revalida papel, propriedade e configuração.

## O que NÃO fazer

- Não criar classes/poderes/perícias "genéricos" fora da biblioteca.
- Não hardcodar custos, dados ou progressões — tudo vem de
  `rule_sets`/`rule_definitions`/`configRegras` da campanha.
- Não alterar `characters.data.__*` fora dos módulos dedicados.
- Não expor valores internos do D10, atributos privados ou vida de NPC
  a jogadores/espectadores.
- Não tratar ausente/contraditório como "valor padrão inventado" —
  fail-closed e escalar ao dono.
