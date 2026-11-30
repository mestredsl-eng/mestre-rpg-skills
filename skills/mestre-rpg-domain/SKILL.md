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
  version: "1.2"
---

# Mestre RPG — Domínio (Caçadores & Caçados)

## Princípio fundamental

O projeto implementa **Caçadores & Caçados**. A campanha e sua biblioteca de
regras configuram os elementos aplicáveis, mas isso não autoriza criar um
sistema genérico paralelo, importar mecânicas de outros RPGs ou substituir
os termos e procedimentos canônicos. Trabalhe com os conceitos existentes
(talentos, perícias, habilidades, conhecimentos e demais elementos
documentados na campanha) e confirme o vínculo e a regra no código atual.

**REGRA DE OURO:** nunca invente regras. Se a informação estiver ausente
ou contraditória, consulte o código-fonte e a documentação do repositório
`mestre-rpg` e escale ao dono. O servidor é a autoridade — o cliente
nunca decide regra.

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

## Dados D10 — regra de resolução canônica

- A rolagem usa os resultados definidos pela regra da campanha. Não
  presumir que face natural 1/10 determina, por si só, erro crítico ou
  acerto crítico: não importar essa convenção de outro sistema.
- Categorias de resultado: **erro crítico, erro, acerto e acerto crítico**.
- Cancelamentos: 1 erro crítico cancela 1 acerto; 1 acerto crítico
  cancela 1 erro; 1 erro cancela 1 acerto.
- Críticos não cancelam outros críticos. Não cancelar erro crítico com
  acerto crítico, nem acerto crítico com erro crítico.
- Determinar o resultado pelo conjunto de resultados restantes após
  aplicar os cancelamentos, respeitando as quantidades. Testar pares,
  múltiplos cancelamentos, empates e resultados líquidos.
- Se o código atual, testes antigos ou documentação técnica divergirem
  desta regra confirmada pelo dono, registrar a divergência e corrigir a
  implementação/testes sem enfraquecer a regra de produto.
- **Divergência já observada na base consultada para esta revisão:**
  `servidor/src/lib/d10.ts` ainda contém `classificarD10` com face
  interna 10 → acerto crítico e face 1 → erro crítico; o resolvedor de
  ações reutiliza essa classificação. Isso não transforma a convenção
  por face em regra aprovada. Tratar como incompatibilidade a corrigir,
  não como precedente para novas funcionalidades.
- Consultar o motor e a apresentação no SHA atual antes de documentar
  nomes de funções, faces exibidas ou detalhes internos de implementação.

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
- Pontos de Sangue: usar o recurso já existente na ficha — não criar
  segunda ficha ou mana paralela. Capacidade máxima e saldo atual são
  conceitos diferentes. **Cada uso de Poder consome 1 PS**, tanto na
  ativação narrativa quanto no uso associado a teste; validar no servidor
  e registrar cada consumo no ledger/histórico próprio.
- Recuperação conforme a natureza: humano recupera ao **Descansar**;
  vampiro recupera ao **Alimentar-se**. Não oferecer recuperação de uma
  natureza a outra por conveniência de implementação.
- Natureza desconhecida ou configuração parcial: fail-closed; nunca
  inferir natureza por ausência de dados.
- **Divergência já observada na base consultada para esta revisão:**
  `sangue-acoes.ts` resolve custos por `key` e trata custo ausente como
  gratuito; o caminho de D10 também recebe custo resolvido pela
  configuração. Isso diverge da decisão de produto de 1 PS por uso.
  Não documentar custo zero como regra: registrar e corrigir a
  implementação para preservar o custo canônico de 1 PS.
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
  `__hp`, `__vitalidade`, `__pontos`, `__sangue`) — IDs de campo nunca começam com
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
- Não hardcodar custos configuráveis de criação/XP ou progressões;
  esses valores vêm da campanha. **Exceção de produto:** cada uso de
  Poder custa 1 PS; configuração ausente não pode tornar o uso gratuito
  nem substituir essa regra.
- Não alterar `characters.data.__*` fora dos módulos dedicados.
- Não expor valores internos do D10, atributos privados ou vida de NPC
  a jogadores/espectadores.
- Não tratar ausente/contraditório como "valor padrão inventado" —
  fail-closed e escalar ao dono.

## Precedência das regras de produto (atualização do dono)

As decisões explícitas do dono do projeto e a documentação canônica da campanha **Caçadores & Caçados** prevalecem sobre exemplos antigos, suposições genéricas de RPG e descrições históricas desta skill. Se o código divergir de uma regra confirmada, não normalize a divergência como comportamento correto: registre-a como possível bug, reproduza-a e escale ao dono quando houver ambiguidade de produto.

- Não enquadrar o jogo como sistema genérico, não criar mecânicas paralelas e não importar convenções de outros RPGs. Use os conceitos e termos já existentes em Caçadores & Caçados: talentos, perícias, habilidades e conhecimentos, conforme a regra aplicável.
- Não inferir classe, natureza, espécie, profissão, capacidade ou progressão a partir de ausência de dados. Falha de configuração ou vínculo desconhecido deve ser tratada de modo seguro e explícito.
- **Resolução D10:** os resultados são erro crítico, erro, acerto e acerto crítico. A resolução é por cancelamento de quantidades: cada erro crítico cancela um acerto; cada acerto crítico cancela um erro; cada erro cancela um acerto. Críticos não cancelam outros críticos. Não substituir isso por regra de face natural 1/10, nem por uma soma genérica de sucessos, nem decidir o resultado apenas pela face. Testar combinações e saldo final de resultados; se a implementação divergir, corrigir a implementação, não a regra.
- **Sangue/Poder:** usar o recurso já existente na ficha. Capacidade e saldo são diferentes; cada uso de Poder consome 1 PS. Humano recupera ao Descansar; vampiro ao Alimentar-se. Não criar recurso paralelo.
- **Natureza:** Necromancia é um Poder; humano que realmente manifesta Poder é Meta-humano. Natureza desconhecida, por si só, não classifica personagem como Meta-humano.
- **Mundo Vivo:** o mundo simula somente enquanto o servidor está ligado; desligado, o mundo congela, sem avanço retroativo. NPCs, notícias, instituições e acontecimentos devem compartilhar uma linha histórica coerente. NPC não conhece fatos sem fonte plausível de conhecimento. Geração em lote deve respeitar escala controlada: mundo amplo, mas não gigantesco nem acima de centenas de milhares de NPCs.
- **Morte mecânica e registro civil são eixos distintos.** Não sincronizar automaticamente morte de ficha com óbito civil, nem ressurreição com reativação civil. Cada transição precisa respeitar autoridade e registro próprios.

Essas decisões definem intenção de produto; detalhes de implementação, nomes de funções, schemas e endpoints devem ser conferidos no SHA atual do repositório principal antes de serem documentados como estado existente.
