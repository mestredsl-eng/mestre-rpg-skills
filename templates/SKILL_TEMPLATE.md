# SKILL.md template — mestre-rpg-skills

Copie para `skills/<nome>/SKILL.md` e preencha.

```markdown
---
name: <nome-kebab-case>
description: >-
  <O que esta skill governa e quando invocar — seja específico:
  domínios, palavras-chave, arquivos cobertos. Esta descrição é o que
  o agente lê para decidir usar a skill.>
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.0"
---

# <Título da Skill>

## Princípio / REGRA FUNDAMENTAL

<A regra não negociável desta skill.>

## Fontes autoritativas

| Assunto | Arquivo no mestre-rpg |
|---|---|
| <tema> | `<caminho real>` |

## Conteúdo

<Seções curtas e operacionais. Prefira tabelas e listas a prosa.
Sempre aponte para arquivos reais do código.>

## O que NÃO fazer

- <anti-padrões específicos deste domínio>
```

Checklist antes do PR:

- [ ] `name` único e em kebab-case
- [ ] `description` contém gatilhos de uso reais
- [ ] Toda referência a código aponta para arquivo/linha existente
- [ ] Nenhuma regra inventada — estado real do `mestre-rpg`
- [ ] Sem segredos nem dados de campanha
- [ ] `CHANGELOG.md` atualizado (seção Unreleased)
