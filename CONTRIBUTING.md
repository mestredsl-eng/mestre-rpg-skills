# Contribuindo com as Skills do Mestre RPG

## Princípios

1. **Intenção do produto vem das decisões canônicas.** Decisões
   explícitas do dono e regras oficiais da campanha Caçadores & Caçados
   definem o comportamento esperado. O código não revoga uma decisão
   confirmada só porque ainda implementa outra coisa.
2. **Estado técnico vem do código atual.** Skills devem separar regra
   pretendida de comportamento implementado. Para descrever APIs,
   schemas, arquivos, comandos e fluxos existentes, conferir o SHA atual
   de `mestre-rpg`; nunca inventar nem perpetuar arquitetura imaginária.
3. **Divergência é bug ou dúvida, não uma nova regra.** Quando código e
   decisão de produto divergirem, registrar a evidência, preservar a
   regra confirmada e encaminhar a correção ao responsável. Quando a
   decisão ou a documentação canônica forem ambíguas, escalar ao dono
   antes de escolher uma interpretação.
4. **Sem segredos.** Este repositório é compartilhado entre agentes —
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
3. Valide com `node scripts/validate-skills.mjs` (frontmatter,
   nomes únicos, licenças, versões e inventário); depois confira a
   instalação local com `npx skills add ./mestre-rpg-skills -l`.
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
