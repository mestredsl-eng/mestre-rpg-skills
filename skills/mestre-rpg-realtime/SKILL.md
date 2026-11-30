---
name: mestre-rpg-realtime
description: >-
  Tempo real do Mestre RPG com Socket.IO: handshake autenticado, rooms
  por usuário/sessão/campanha/personagem, eventos da mesa (chat OOC,
  testes D10, turnos, timer, VTT), Internet diegética, rate limit,
  barreira de restauração e prevenção de duplicidade. Use ao tocar
  sockets, sincronização, turnos, reconexão ou permissões em tempo
  real — preserve a separação chat OOC × Internet diegética.
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.1"
---

# Mestre RPG — Tempo Real (Socket.IO)

## Topologia

- `servidor/src/sockets/index.ts` — bootstrap: `Server` em
  `path:"/socket.io"`, CORS/`allowRequest` por `origemPermitida`
  (localhost, LAN, `dominioPublico`), middleware de autenticação e
  rooms base. Registra `registrarMesa`, `registrarSangue`,
  `registrarInternet`.
- Handshake: `autenticarHandshake(cookie|authorization)` →
  `socket.data.usuario` + `sessaoId`. Todo socket entra em
  `usuario:{userId}` e `sessao:{sessaoId}` (logout revoga por sessão).
- Rooms de campanha:
  - `campanha:{campaignId}` — via `entrar-campanha` (membership ativo
    revalidado atomicamente antes do join; `barreiraRestauracaoAtiva`
    bloqueia entrada durante restauração).
  - `internet:{campaignId}:{characterId}` — via `entrar-internet`
    (membership + titularidade + `personagemAutorizadoInternet`
    revalidado **no join e em cada entrega**).

## Domínios de eventos

**Mesa** (`sockets/mesa.ts`, helper `on(socket, evento, handler)` que
embrulha em `opCampanhaALS` + libera leases no `finally`):

`mesa:entrar`, `mesa:sair`, `mesa:vtt:mapa`, `mesa:vtt:token`,
`mesa:vtt:nevoa`, `mesa:vtt:nevoa:sincronizar`, `mesa:vtt:sincronizar`,
`mesa:mensagem` (chat OOC), `mesa:teste:pedir`, `mesa:teste:rolar`,
`mesa:rolar`, `mesa:teste:decidir`, `mesa:turno`, `mesa:timer`.

**Internet diegética** (`sockets/internet.ts`):

`internet:conversa-entrar`, `internet:conversa-sair`,
`internet:mensagem:enviar` — contas, conversas e mensagens vivem no
schema `internet_*` e na lib `internet.ts`/`internet-fanout.ts`.

**Sangue** (`sockets/sangue.ts`) — eventos do recurso Pontos de
Sangue (HMAC v2, ver `teste-sangue-*`).

## Regras invioláveis

1. **Autenticação antes de tudo** — nenhum handler processa sem
   `socket.data.usuario`; salas são sempre derivadas no servidor
   (o cliente nunca escolhe `campanha:*`/`internet:*` diretamente).
2. **Rate limit por ação** — `criarLimitadorSocket` +
   `LIMITES_SOCKET_MESA`; chave `userId:acao` (abas compartilham
   cota). Consumir **depois** da autenticação/validação mínima e
   **antes** de trabalho caro. Estouro → ACK `{ok:false,
   codigo:"RATE_LIMITED", retryAfterMs}`, nunca derruba o socket.
3. **`resolverCtx` revalida tudo** — sessão, membership ativo e
   barreira de restauração imediatamente antes de mutar/emitir.
   Reuso de lease via `leaseOperacaoALS` quando o handler já está
   dentro de `opCampanhaALS`.
4. **Barreira de restauração** — `barreiraRestauracaoAtiva(campaignId)`
   em entrar-campanha, entrar-internet, resolverCtx e emissões. Join
   checa→revalida atomicamente (sem `await` entre check e `join`).
5. **Serialização VTT** — `comLockVtt` (fila de promessas) torna o
   ciclo ler→validar→alterar→gravar→emitir atômico por sessão;
   `vttParaDestinatario` filtra por papel antes de emitir.
6. **Visibilidade fail-closed** — testes/mensagens: `publica` vai à
   sala, `privada` só ao dono, `mestre`/`secreta`/desconhecida só a
   mestres (`classeVisibilidadeTeste`, `mensagemVisivel`,
   `npcFichaVisivel`). Nunca tratar desconhecido como público.
7. **Chat OOC ≠ Internet diegética** — `mesa:mensagem` é conversa de
   mesa (OOC); `internet:*` é o canal in-world (contas, conversas,
   bloqueio). Não misturar payloads, salas ou regras de visibilidade.
8. **Idempotência e dedup** — internet tem idempotência antes de
   elegibilidade/rate-limit no envio; operações financeiras/transfer
   usam `requestId`/transações. Ao criar evento novo, defina como
   reenvio/reconexão não duplica efeito.
9. **Emissões** — use `emitirCampanha`/`emitirPrivadoCampanha`
   (`lib/io.ts`) que respeitam leases e barreiras; nunca
   `io.to(room).emit` cru em fluxo de campanha.
10. **Reconexão** — estado persistido no banco/`vtt_state`; o cliente
    re-sincroniza via `mesa:vtt:sincronizar`, `internet:conversa-*`.
    Eventos não são "replay": projeções atuais são reenviadas.

## Mundo Vivo — contrato de produto e estado de implementação

A regra de produto foi fechada pelo Dono em 30/11/2026 e é
**transversal**: NPCs, economia/ledger, política, órgãos públicos,
territórios, Internet, eventos e qualquer sistema autônomo devem
respeitá-la.

A simulação autônoma só avança quando as três condições forem
verdadeiras simultaneamente:

1. campanha com status `andamento`;
2. pelo menos uma sessão da campanha com status `ativa`;
3. processo do servidor em execução.

Se qualquer condição for falsa, o mundo congela. Ao voltar a ficar
elegível, retoma-se o estado persistido **sem catch-up**, sem
compensar downtime e sem executar ticks atrasados. `preparacao`
permite configurar o mundo, mas não simulação autônoma;
`pausada` congela; `concluida` e `arquivada` encerram a simulação
definitivamente e preservam os dados.

**Semântica de mesa:** o schema atual permite mais de uma sessão
`ativa` por campanha; o contrato desta fatia é booleano:
existe ao menos uma sessão ativa. Não introduzir unicidade de sessão
ativa nem contar sessões para acelerar a simulação sem nova decisão
de produto.

**Configuração manual não é simulação:** criação e materialização de
lotes de NPC por comando explícito do Mestre são autoria/configuração
do mundo e devem continuar disponíveis durante `preparacao`, mesmo
sem sessão ativa. Não aplicar `mundoVivoAtivo` como bloqueio a essa
ferramenta. O comportamento autônomo posterior dos NPCs, porém,
continua subordinado ao predicado central.

**Estado de implementação — não confundir decisão com código:**
`mundoVivoAtivo(campaignId)` é o nome proposto para o predicado
canônico server-side, mas não o trate como helper já existente até
que esteja implementado, testado e integrado em `main`. Não espalhe
condições equivalentes por módulos; a implementação deve oferecer
uma única fonte de verdade e uma forma transacional para os pontos
de escrita.

### Tempo de campanha e patrocínios

O schema de `campaign_timeline.tempo_mundo` documenta que o campo
pode ser `NULL` (“sem relógio hoje”). Ele é metadado da timeline,
não deve ser tratado como relógio lógico existente.

A liquidação de patrocínios `data_alvo` atualmente compara com
`new Date()`, possui sweep periódico e ainda tem caminhos GET que
podem movimentar saldo/ledger. `campaign_timeline.tempo_mundo` não é
um relógio lógico utilizável: pode ser `NULL` (“sem relógio hoje”).

**Decisão final do Dono (30/11/2026): tudo congela com o Mundo Vivo.**
A proposta TG de manter `data_alvo` correndo no relógio real foi
rejeitada. O prazo de patrocínio consome tempo somente enquanto o Mundo
Vivo está ativo. Durante preparação, pausa, ausência de sessão ativa,
servidor desligado ou estado terminal, não há avanço de prazo, pagamento
automático, mutação de ledger nem catch-up na retomada.

Implementação obrigatória:

- um relógio lógico único, persistido por campanha, que avança somente
  quando campanha=`andamento`, existe ao menos uma sessão=`ativa` e
  o processo do servidor está ligado;
- converter `data_alvo` para a base lógica com migração dos acordos
  existentes, preservando tempo restante e tratando explicitamente
  prazos já vencidos na data de corte;
- até relógio e migração estarem implementados/testados, suspender a
  liquidação automática de `data_alvo`; nunca liquidar usando
  `new Date()` durante o freeze nem no primeiro instante da retomada;
- fazer a liquidação verificar o relógio lógico e o estado elegível no
  ponto financeiro atômico;
- remover efeitos colaterais financeiros de GET: lista/detalhe são
  leituras puras;
- não criar relógios locais por módulo nem resolver isso apenas com
  um gate no `setInterval`;
- preservar atomicidade, autorização, idempotência e restore dos dados.

A aceitação bilateral explícita de um acordo `imediato` é ação de
usuário, não tick autônomo, mas ainda obedece às regras normais de
elegibilidade e mutação da campanha; não contorna campanha pausada,
concluída ou arquivada.

## Dados D10 na mesa

- Eventos de teste devem respeitar a resolução D10 canônica descrita em
  `mestre-rpg-domain`: quatro categorias e cancelamentos por quantidade.
  Não inferir a regra final de uma face natural nem recalcular o resultado
  no cliente.
- Dados físicos e iniciativa são fluxos distintos; confirmar lados,
  funções e contratos no código do SHA atual antes de alterar ou documentar.
- Vitalidade pode remover dados da rolagem (`penalidadeDados`) —
  aplicado no servidor, nunca no cliente.

## Anti-padrões

- Não criar rooms que o cliente nomeia livremente.
- Não emitir evento de mutação sem ACK/`emitirCampanha`.
- Não guardar estado de mesa só em memória de socket (sessões caem).
- Não logar payloads com conteúdo privado de teste/mensagem.
