---
name: mestre-rpg-database
description: >-
  Banco de dados do Mestre RPG: SQLite local com Drizzle ORM, schema em
  servidor/src/db/schema.ts, migrações drizzle-kit, backup completo,
  restauração com confirmação e barreiras de integridade. Use ao
  alterar schema, criar migrações, tocar em persistência ou dados de
  campanha — alterações destrutivas exigem planejamento, backup e
  validação.
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.0"
---

# Mestre RPG — Banco de Dados

## Modelo

- **SQLite local** em `banco/mestre-rpg.db` (WAL: `.db-shm`, `.db-wal`),
  driver **better-sqlite3 12.9** (síncrono) + **drizzle-orm 0.45**.
- Fonte única do schema: `servidor/src/db/schema.ts` (~911 linhas,
  `sqliteTable`). Nunca editar o `.db` à mão.
- Migrações: `servidor/migrations/NNNN_*.sql` + `meta/`, geradas por
  `drizzle-kit` e aplicadas por `servidor/src/db/migrate.ts`.
- `characters.data` é JSON livre: a ficha e os estados reservados
  (`__xp`, `__hp`, `__vitalidade`, `__pontos`, `__sangue`…) vivem aí,
  **não** em colunas. Mudar chaves `__*` = mudança de contrato, não de
  schema.

## Principais tabelas (schema.ts)

| Domínio | Tabelas |
|---|---|
| Contas/auth | `users`, `admin_principal`, `auth_sessions` |
| Campanhas | `campaigns`, `memberships`, `invitations`, `sessions` |
| Fichas | `sheet_templates`, `sheet_versions`, `characters`, `character_fields`, `character_transfers` |
| Regras | `rule_sets`, `rule_definitions`, `rule_books`, `rule_book_items`, `rule_book_backups`, `campaign_rule_books` |
| Mesa | `turns`, `chat_messages`, `rolls`, `tests`, `notes`, `note_attachments`, `snapshots` |
| Patrimônio/economia | `inventory_entries`, `equipment_entries`, `item_templates`, `financial_accounts`, `money_transactions`, `operacao_estornos`, `vehicles`, `shops`, `shop_managers`, `shop_offers`, `shop_orders`, `xp_lotes` |
| Arquivos | `folders`, `files` |
| Guildas | `guilds`, `guild_members`, `guild_invites` |
| Internet diegética | `internet_accounts`, `internet_contacts`, `internet_conversations`, `internet_participantes`, `internet_messages` |
| Operação | `backups`, `audit_logs`, `server_settings`, `novidades`, `novidade_leituras` |

Índices/únicos via `index()`/`uniqueIndex()` do drizzle — conferir no
schema antes de assumir cardinalidade.

## Fluxo de migração (obrigatório)

```bash
npm run db:generate -w servidor   # drizzle-kit generate → nova migration
npm run db:migrate  -w servidor   # aplica pendentes (idempotente)
```

Regras:

- Migrações são **aditivas** por convenção do projeto (ver
  `docs/GUIA-OPERACAO.md` §upgrade). O histórico `0000–0041+` só faz
  `CREATE`/`ALTER` aditivos e seeds de `novidades`.
- `db:migrate` roda no boot do `.bat` e em `npm run dev`? — na prática
  o `iniciar-mestre-rpg.bat` e o upgrade manual rodam `db:migrate`
  antes de subir; `src/db/migrate.ts` é o aplicador.
- **Nunca** gerar migration com `drizzle-kit push` ou editar SQL de
  migration já aplicada sem migração corretiva.
- `servidor/src/db/backup-pre-update.ts` + `trava-instancia.ts`:
  backup automático pré-update e trava de instância única — preservar.

## Backup e restauração (sagrados)

- Backup completo = banco (API de backup do SQLite, consistente com o
  servidor gravando) + `arquivos/campanhas/` + `configuracao/` +
  manifesto. Destino `backups/<data>_<tipo>/`.
- Política: backup antigo só é apagado **depois** do novo validado;
  agendamentos `manual|diario|semanal|ambos` com retenção configurável
  em `server_settings`.
- Restauração exige digitar `RESTAURAR`, cria backup de segurança do
  estado atual e é aplicada no boot (`aplicar-restauracao.ts`) com o
  banco antigo preservado em `backups/pre_restore_*/` para rollback.
- `lib/validar-backup.ts`, `lib/protecao-backup.ts`,
  `lib/restaurar.ts`, `teste-backup-pre-migration.mjs`,
  `teste-integridade-sqlite.mjs` são os guardiões — não enfraquecer.

## Regras de ouro para agentes

1. **Proibido** `DROP`, `DELETE` em massa, `ALTER` destrutivo ou
   reescrita de dados de campanha sem: (a) backup prévio, (b)
   migration aditiva, (c) teste de migração e (d) OK do dono.
2. Toda mudança de schema segue o fluxo generate→migrate→testar;
   registrar em `CHANGELOG.md` quando afetar dados.
3. Integridade referencial é lógica (joins por `campaignId`/
   `characterId`); SQLite não tem FK enforcement confiável aqui —
   validar nos services, não assumir cascade.
4. Concorrência: driver síncrono serializa escritas; operações
   multi-tabela de domínio usam transações Drizzle (`db.transaction`)
   — nunca sequências soltas quando atomicidade importa (financeiro,
   compras, convites, transferências).
5. Antes de mexer em dados: rodar `teste-integridade-sqlite.mjs` e/ou
   `npm run test:comercio -w servidor` conforme o domínio.
6. `banco/` e `backups/` **nunca** são commitados; seeds de regras
   ficam em `lib/seed-regras.ts`/migrations, não em dumps.

## Sinais de alerta

- Migration editada após merge/aplicada → criar nova migration.
- `characters.data` crescendo sem bound → historicos usam
  `slice(-N)` (ver `vida.ts`, `pontos.ts`, `progressao.ts`).
- Qualquer escrita fora de transação em fluxo com saldo/estoque →
  bug de concorrência (há testes `teste-financeiro-atomico.mjs`,
  `teste-autorizacao-concorrencia.mjs` como referência).
