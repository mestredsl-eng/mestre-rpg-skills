# References — fontes de conhecimento do Mestre RPG

Este diretório aponta para as **fontes autoritativas** dentro do
repositório `mestre-rpg`. As skills em `skills/` resumem; estes arquivos
são a verdade — em caso de divergência, o código vence.

## Produto e operação

| Tema | Arquivo no mestre-rpg |
|---|---|
| Visão geral, stack, etapas | `README.md` |
| Operação, portas, backup, upgrade, HTTPS | `docs/GUIA-OPERACAO.md` |
| Identidade visual Terror & Mistério | `docs/identidade-visual-terror-misterio.md` |
| Hierarquia de contas | `docs/hierarquia-contas.md` |
| Primeira partida | `docs/PRIMEIRA-PARTIDA.md` |
| Segurança (rate limit, adversarial) | `docs/SEGURANCA-RATE-LIMIT-296.md`, `docs/SEGURANCA-ADVERSARIAL-296.md` |
| WCAG | `docs/WCAG-REVIEW-1.0.9.md`, `docs/WCAG-CONTRASTE-GRADIENTES-1.0.9.md` |

## Domínio (regras do jogo)

| Tema | Arquivo |
|---|---|
| Config de regras da campanha | `servidor/src/lib/regras.ts` |
| Estrutura/validação de ficha, pontos | `servidor/src/lib/ficha.ts` |
| XP/Merit | `servidor/src/lib/progressao.ts` |
| Dados D10 | `servidor/src/lib/d10.ts` |
| Iniciativa d20 | `servidor/src/lib/iniciativa.ts` |
| HP/Vitalidade | `servidor/src/lib/vida.ts` |
| Defeitos | `servidor/src/lib/defeitos.ts` |
| Pontos bônus (`__pontos`) | `servidor/src/lib/pontos.ts` |
| Sangue | `servidor/src/lib/sangue.ts`, `sangue-acoes.ts` |
| Régua | `servidor/src/lib/regua.ts` |
| VTT/névoa/tokens | `servidor/src/lib/vtt.ts`, `vtt-vida.ts` |
| Sementes da biblioteca de regras | `servidor/src/lib/seed-regras.ts` |

## Persistência

| Tema | Arquivo |
|---|---|
| Schema Drizzle | `servidor/src/db/schema.ts` |
| Migrações | `servidor/migrations/` + `servidor/drizzle.config.ts` |
| Aplicador de migração | `servidor/src/db/migrate.ts` |
| Backup/restauração/trava | `servidor/src/lib/backup.ts`, `restaurar.ts`, `validar-backup.ts`, `protecao-backup.ts`, `db/trava-instancia.ts` |

## Tempo real

| Tema | Arquivo |
|---|---|
| Bootstrap Socket.IO, auth, rooms | `servidor/src/sockets/index.ts` |
| Mesa (chat/testes/turnos/VTT) | `servidor/src/sockets/mesa.ts` |
| Internet diegética | `servidor/src/sockets/internet.ts`, `servidor/src/lib/internet*.ts`, `gate-internet.ts` |
| Sangue tempo real | `servidor/src/sockets/sangue.ts` |
| Emissões/leases/barreiras | `servidor/src/lib/io.ts` |
| Rate limit socket | `servidor/src/lib/socket-rate-limit.ts` |

## Frontend

| Tema | Arquivo |
|---|---|
| Identidade visual (tokens) | `site/src/identidade-visual.css`, `preferencias-visuais.css`, `temasVisuais.ts` |
| Telas | `site/src/paginas/` |
| Socket client | `site/src/socket.ts`, `ConexaoSocket.tsx`, `useSincronizacao.ts` |
| Convenção D10 (exibição) | `site/src/convencaoD10.ts` |

## Verificação

| Tema | Arquivo |
|---|---|
| Testes unitários servidor | `servidor/testes/*.test.ts` (`tsx --test`) |
| Homologações/E2E | `homologacao-*.mjs`, `teste-*.mjs` na raiz |
| Suites | `_run-suites.sh`, `scripts/` |
| CI | `.github/workflows/` |
