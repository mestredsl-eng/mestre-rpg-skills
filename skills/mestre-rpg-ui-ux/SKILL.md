---
name: mestre-rpg-ui-ux
description: >-
  Identidade visual e experiência do Mestre RPG: direção "terror e
  mistério", fichas dinâmicas, mesa de RPG, interfaces do Mestre e dos
  jogadores, responsividade mobile, acessibilidade e consistência.
  Use ao criar ou revisar UI — respeite os tokens, os papéis e as
  telas existentes; não recrie interfaces sem necessidade.
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.0"
---

# Mestre RPG — UI/UX

## Identidade: Terror & Mistério

Direção artística permanente (`docs/identidade-visual-terror-misterio.md`):
sombria e elegante — investigação, suspense, segredos. **Atmosfera é
apoio à narrativa, nunca obstáculo para jogar**: leitura, contraste e
resposta rápida têm prioridade sobre decoração.

Tokens CSS canônicos (em `site/src/identidade-visual.css` +
`preferencias-visuais.css`):

| Token | Valor | Uso |
|---|---|---|
| `--horror-noite` | `#0b0a0f` | fundo mais profundo |
| `--horror-carvao` | `#131118` | fundo estrutural |
| `--horror-superficie` | `#1b1720` | cartões/painéis |
| `--horror-superficie-elevada` | `#211b26` | superfície elevada |
| `--horror-vinho` | `#8d3d4b` | acento principal (ação/perigo) |
| `--horror-vinho-claro` | `#b85c69` | foco/realce |
| `--horror-ambar` | `#b99a62` | detalhe editorial |
| `--horror-texto` | `#eee7e8` | texto principal |
| `--horror-texto-suave` | `#b4a9b1` | texto secundário |

- Tipografia funcional: pilha de sistema; Georgia/serif só para marca
  e títulos selecionados.
- Novas atmosferas/temas **sobrescrevem tokens** — nunca espalhar
  cores literais por componentes (`temasVisuais.ts`,
  `preferencias-visuais.css`, `PreferenciasVisuais.tsx`).
- Grão sutil e vinheta ok; nada de vídeo/imagem pesada de fundo.

## Estrutura de telas (`site/src/paginas/`)

- **Jogador:** `Personagens` (ficha), `Campanha`, `Mesa` (chat,
  testes, dados 3D), `Diario`, `Patrimonio`, `Internet` (+`internet/`),
  `Guildas`, `Historico`, `Conta`, `PreferenciasVisuais`.
- **Mestre:** `Admin`, `AdminNovidades`, `Servidor`, `Regras`,
  `RegrasSangue`, `ModelosFicha`, `Novidades`, `Acervo`, `Arquivos`,
  `Patrimonio`, gestão de sessão na `Mesa`.
- **Auth/fluxo:** `Login`, `Convite`, `ConviteCadastro`.

Componentes de domínio na raiz de `site/src/`: `FichaForm`,
`EditorFicha`, `D10`, `Dados`, `MesaDados3D`/`MesaDadosArea`/
`MesaDadosFisica(Lazy)` (three.js + Rapier), `Vida`, `PainelSangue`,
`PainelDefeitos`, `ProgressaoXp`, `XpLote`, `ExtratoXp`, `Modal`,
`Notificacoes`, `AvatarRetrato`, `IconeInterface`.

## Papéis e o que cada um vê

- O servidor decide visibilidade/edição por campo
  (`visibilidade`, `editavelPor`, `campoVisivelPara`); a UI apenas
  reflete `podeEditar*`/`campos` recebidos — nunca reimplementar regra
  de permissão no cliente.
- Vida de NPC e atributos privados: a UI mostra o que a API já filtrou
  (`vidaParaFicha`) — não tentar "desvendar" no front.
- Chat OOC (`mesa:mensagem`) e Internet diegética são superfícies
  separadas (`Internet.tsx` + `paginas/internet/`).

## Responsividade e mobile

- Etapa 14 estabeleceu fundação responsiva: tabelas densas viram
  cartões no mobile; fileiras da mesa/regras/arquivos adaptadas.
- Testar em desktop e celular; homologações visuais usam Playwright
  (`homologacao-*.mjs`, `auditoria-visual.mjs`).
- Nada de overflow horizontal; alvos de toque adequados na mesa.

## Acessibilidade

- Diretriz WCAG AA: há `docs/WCAG-REVIEW-1.0.9.md`,
  `docs/WCAG-CONTRASTE-GRADIENTES-1.0.9.md`, `gerar-wcag-review-297.mjs`,
  `wcag-avaliador-297.mjs`, `teste-a11y-fluxos-297.mjs`,
  `teste-acessibilidade.mjs`, `nomes-acessiveis-297.mjs`.
- Contraste de texto ≥ 4.5:1; foco visível; navegação por teclado;
  `prefers-reduced-motion` respeitado (há skill/branch de motion).
- Nomes acessíveis em controles; não depender só de cor para estado.

## Consistência e performance

- Reutilize `Modal`, `IconeInterface`, componentes de página
  existentes; siga `estilos.css`/`identidade-visual.css`.
- `vercel-react-best-practices` + `web-design-guidelines` (skills
  públicas instaladas) guiam revisão; `React.lazy` já usado para
  física (`MesaDadosFisicaLazy`) — manter code-splitting de three.js.
- Estados de carga/erro/vazio são obrigatórios em telas novas
  (`ErrorBoundary.tsx` existe na raiz).

## Não fazer

- Não recriar telas/fichas/mesa do zero; estender o existente.
- Não hardcodar paleta fora dos tokens; não usar vermelho/âmbar
  fora do papel semântico definido.
- Não exibir dados que a API não enviou por papel (vida, fichas de
  NPC, inventário privado).
- Não quebrar o layout mobile para acomodar desktop.
