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
