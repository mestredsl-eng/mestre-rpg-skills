# Contribuindo com as Skills do Mestre RPG

## Princípios

1. **Estado real ou nada.** Skills documentam o código como ele é.
   Arquitetura imaginária, regras inventadas ou APIs que não existem
   são bugs graves — prefira apontar o arquivo-fonte a descrever de
   memória.
2. **Regras do jogo vêm do código.** `mestre-rpg-domain` só muda
   quando `servidor/src/lib/` (ou docs oficiais) mudar. Dúvida sobre
   regra de Caçadores & Caçados → consultar o código e escalar ao
   dono; nunca inventar classe/atributo/perícia/progressão.
3. **Sem segredos.** Este repositório é compartilhado entre agentes —
   nada de credenciais, dumps de banco, dados de campanhas reais ou
   configurações de `configuracao/`.

## Formato de uma skill

Cada skill é uma pasta `skills/<nome>/SKILL.md` com frontmatter:

```markdown
---
name: nome-da-skill
description: >-
  O que a skill governa + gatilhos de uso (quando invocar).
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.0"
---
```

- `name`: kebab-case, único no repositório.
- `description`: é o que o agente lê para decidir invocar — seja
  específico (domínios, palavras-chave, arquivos cobertos).
- Corpo em pt-BR (padrão do projeto), com referências a caminhos
  reais do `mestre-rpg` (`servidor/src/...`, `site/src/...`).

## Fluxo de alteração

1. Crie branch `docs/skill-<nome>` a partir de `main`.
2. Edite a skill afetada; atualize `CHANGELOG.md` (seção
   `Unreleased`) e `AGENT_SKILLS_INVENTORY.md` se o inventário mudar.
3. Valide: `npx skills add ./mestre-rpg-skills -l` lista as skills;
   abra o `SKILL.md` e confira frontmatter.
4. PR para `main`; mantenedores revisam contra o código real.

## Atualizando após mudança no mestre-rpg

Quando o projeto principal mudar de forma relevante (novo módulo de
regras, novo schema, novo fluxo de socket, nova tela), atualize a
skill correspondente **no mesmo ciclo** — skills desatualizadas são
piores que nenhuma skill.

## Não incluir

- Skills públicas duplicadas (elas vêm dos repositórios de origem —
  não vendorizar).
- Geradores de código ou scripts executáveis dentro de `SKILL.md`.
- Conteúdo de outros projetos (ex.: Iptv-mestre).
