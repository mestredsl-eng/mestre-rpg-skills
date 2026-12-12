---
name: mestre-rpg-architecture
description: >-
  Arquitetura real do Mestre RPG: monorepo npm workspaces com backend
  Node/Express/Socket.IO/SQLite/Drizzle/zod (servidor/) e frontend
  React 19/Vite/TypeScript/three.js (site/). Use ao planejar ou
  implementar qualquer mudança — conheça as camadas, os limites
  arquiteturais e a organização real antes de propor estrutura nova.
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.2"
---

# Mestre RPG — Arquitetura

## Visão geral

Aplicação **self-hosted**: o backend serve a SPA, a API REST e o
Socket.IO na mesma porta. Não há deploy em nuvem nem cliente
instalável — mestres, jogadores e espectadores usam o navegador.

```
mestre-rpg/                  (npm workspaces)
├── servidor/                @mestre-rpg/servidor — Node 20.19+, ESM ("type":"module")
│   ├── src/
│   │   ├── index.ts         bootstrap: config, db, rotas, sockets, SPA
│   │   ├── config.ts        servidor.json + variáveis de ambiente
│   │   ├── db/              schema.ts (Drizzle), index.ts, migrate.ts,
│   │   │                    trava-instancia.ts, backup-pre-update.ts,
│   │   │                    aplicar-restauracao.ts
│   │   ├── lib/             domínio puro (regras, ficha, progressao,
│   │   │                    vida, d10, regua, vtt, backup, permissões,
│   │   │                    relogio-mundo, mundo-vivo, npc-lotes…)
│   │   ├── routes/          REST /api/* (auth, campanhas, personagens,
│   │   │                    mesa io, guildas, patrimônio, comércio,
│   │   │                    lugares, território, trabalho, civil, órgãos,
│   │   │                    internet, admin, saúde…)
│   │   ├── sockets/         tempo real: index.ts (handshake/rooms),
│   │   │                    mesa.ts (chat/testes/turnos/VTT),
│   │   │                    sangue.ts, internet.ts
│   │   └── middleware/      auth.ts, error.ts, headers.ts
│   ├── migrations/          SQL gerado pelo drizzle-kit (0000–0061+, confira a mais recente)
│   └── testes/              testes unitários tsx --test
└── site/                    @mestre-rpg/site — React 19 + Vite 6 + TS
    └── src/
        ├── App.tsx, main.tsx, auth.tsx, socket.ts, ConexaoSocket.tsx
        ├── paginas/         telas por papel (Mesa, Campanha, Personagens,
        │                    Lugares, Internet, Guildas, Patrimonio,
        │                    Civil, Orgaos, Territorio, Trabalho, Admin…)
        ├── componentes raiz D10.tsx, Dados.tsx, MesaDados*.tsx,
        │                    Vida.tsx, PainelSangue.tsx, ProgressaoXp.tsx…
        ├── estilos.css, identidade-visual.css, temasVisuais.ts,
        │   preferencias-visuais.css
        └── lib/             rolagensHistorico.ts, mestreVoice.ts
```

Dados fora do código (não versionados): `banco/mestre-rpg.db`,
`arquivos/campanhas/`, `backups/`, `configuracao/`, `logs/`.

## Stack e versões (package.json)

- **Backend:** express ^4.21, socket.io ^4.8, drizzle-orm ^0.45,
  better-sqlite3 12.9 (driver síncrono), zod ^4.6, tsx (dev).
- **Frontend:** react/react-dom ^19.1, socket.io-client ^4.8,
  three ^0.187 + @dimforge/rapier3d (dados 3D/ física), vite ^6.3,
  vite-plugin-wasm.
- Node `>=20.19`; workspaces npm na raiz.

## Portas e processos

| Modo | API+SPA | Vite dev |
|---|---|---|
| `npm run dev` | 3001 (`tsx watch`) | 5173 (proxy `/api` e `/socket.io` → 3001) |
| `npm start` / `iniciar-mestre-rpg.bat` | 3001 serve `site/dist` | — |

Variáveis: `MESTRE_PORTA`, `MESTRE_BANCO`, `MESTRE_ARQUIVOS`,
`MESTRE_BACKUPS`, `MESTRE_HOME`; config persistente em
`configuracao/servidor.json` (ver `docs/GUIA-OPERACAO.md`).

## Camadas e limites

1. **`lib/` — domínio puro e testável.** Funções puras ou quase-puras
   que recebem estrutura/regras/dados e devolvem resultados
   (`ResultadoRegua<T>` = `{ok:true,valor}|{ok:false,erro}`). É aqui
   que moram as regras do jogo. Novas regras de domínio entram aqui,
   nunca direto em rota/socket.
2. **`routes/` — REST `/api/*`.** Cada arquivo = um recurso. Rotas
   validam entrada com **zod**, resolvem autorização via
   `middleware/auth.ts` + `lib/permissoes.ts`, e delegam a `lib/`.
3. **`sockets/` — tempo real.** Handshake autenticado
   (`autenticarHandshake`), rooms por usuário/sessão/campanha,
   handlers por domínio (mesa, sangue, internet). Toda mutação
   revalida papel no servidor.
4. **`db/` — persistência.** `schema.ts` é a fonte única do modelo;
   `characters.data` guarda a ficha como JSON com chaves reservadas
   `__*` (nunca viram coluna).
5. **`site/` — apresentação.** Componentes React consomem REST +
   Socket.IO; o servidor é sempre autoridade de estado e permissão.
   Lógica de domínio duplicada no cliente é proibida (ex.: D10 tem
   `site/src/convencaoD10.ts` apenas para exibição).

## Padrões obrigatórios

- **Fail-closed:** configuração parcial/inválida desabilita o recurso
  — nunca completa com valor inventado (ver `sangue`, gate Internet,
  `excecaoCapacidadeSangueDe`).
- **Chaves reservadas `__*`:** metadados internos em
  `characters.data` (`__xp`, `__hp`, `__vitalidade`, `__pontos`,
  `__sangue`…) só mudam via módulos dedicados; `validarFicha`
  descarta chaves desconhecidas.
- **Validação na borda:** zod nos payloads; IDs `__` proibidos em
  campos de ficha; limites de tamanho explícitos.
- **Erros como dados:** helpers retornam `{ok, valor|erro}` ou
  `ResultadoValidacao`; não lançar exceção para fluxo de domínio.
- **Sem estado global novo:** single-process (trava de instância em
  `db/trava-instancia.ts`); rate limit e filas em memória são por
  processo — não introduzir dependência de múltiplos processos.
- **AsyncLocalStorage para operações de campanha** (`lib/io.ts`):
  leases cobrem leitura→validação→mutação→emissão; respeitar
  `barreiraRestauracaoAtiva` em todo caminho de mesa/socket.
- **Mundo Vivo é contrato transversal:** simulação autônoma só pode
  avançar quando campanha=`andamento`, existe sessão=`ativa` e o
  processo está ligado. Qualquer condição falsa congela o mundo sem
  catch-up. Não criar regras/relógios locais; verificar no código se
  a fonte única já foi implementada antes de depender dela.

## Onde NÃO mexer sem necessidade

- Não criar frameworks/arquiteturas paralelas (sem Redux, sem ORM
  novo, sem segunda fonte de regras).
- Não mover lógica de `lib/` para rotas ou componentes.
- Não versionar `banco/`, `arquivos/`, `backups/`, `configuracao/`,
  `logs/` (já cobertos por `.gitignore`).
- Não alterar schema do banco fora do fluxo Drizzle
  (`db:generate` → `migrations/` → `db:migrate`).

## Referências

- `README.md` (raiz do mestre-rpg) — visão de produto e etapas.
- `docs/GUIA-OPERACAO.md` — operação, portas, backups, upgrade.
- `docs/identidade-visual-terror-misterio.md` — direção visual.
- `servidor/drizzle.config.ts`, `tsconfig.base.json`.
