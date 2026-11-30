---
name: mestre-rpg-agent-workflow
description: >-
  Coordenação operacional e contratos de trabalho dos agentes do Mestre RPG.
  Use ao distribuir tarefas, executar trabalho paralelo, revisar entregas,
  resolver dependências ou declarar conclusão. Define papéis, evidências,
  handoffs e critérios para evitar agentes ociosos, retrabalho e aprovações
  baseadas em SHAs antigos.
license: MIT
metadata:
  author: mestredsl-eng
  version: "1.0"
---

# Mestre RPG — Fluxo de trabalho dos agentes

## Princípio de responsabilidade

O coordenador/dono mantém a responsabilidade final por escopo, prioridades,
decisões de produto, integração e qualidade. Delegar execução não transfere
essa responsabilidade. Não declarar que um agente, teste ou revisão foi
executado sem evidência verificável.

## Papéis operacionais

- **PAI — implementação:** dono técnico da mudança. Entende o código existente,
  propõe a menor solução correta, implementa e entrega diff, SHA, testes e
  limitações. Não aprova sozinho a própria entrega.
- **FILHO — homologação independente:** testa o comportamento como usuário,
  cria cenários realistas, regressões, concorrência, falhas e limites. Não
  copia apenas os testes do PAI; relata comandos, resultados e SHA testado.
- **INTERMEDIÁRIO — auditoria adversarial:** procura bypass de autorização,
  vazamento de dados, corrida, inconsistência, abuso, estados inválidos e
  efeitos colaterais. Deve tentar refutar a solução, não apenas confirmá-la.
- **Devin Gerente Operacional — distribuição:** mantém quadro de tarefas,
  responsáveis nominais, dependências e prioridades; impede duplicidade e
  trabalho sem dono.
- **Devin Gerente de Execução — fluxo de entrega:** acompanha branches, PRs,
  checks, conflitos e sequência de integração; não substitui revisão técnica.
- **Técnico Geral — release/compatibilidade:** verifica migrações, atualização,
  rollback, backup/restauração, compatibilidade e critérios de publicação.
- **Dono/coordenador:** decide trade-offs de produto, arbitra divergências,
  revisa criticamente evidências e autoriza a conclusão técnica pela qualidade.

Se a ferramenta disponível não permitir atribuir uma tarefa a um agente,
não simular a atribuição: registrar a limitação e preparar a tarefa para o
responsável humano/sistema apropriado.

## Contrato de toda tarefa

Toda tarefa deve ter:
1. resultado esperado e fora de escopo;
2. responsável nominal e revisor independente;
3. dependências e arquivos/domínios envolvidos;
4. critérios de aceitação observáveis;
5. comandos de teste e cenários negativos;
6. evidência final: branch, PR, SHA exato, diff, comandos/resultados,
   checks de CI e riscos remanescentes.

Não criar issue nova para cada subtarefa quando já existir issue canônica.
Usar checklist/comentários na issue epic; abrir issue separada só quando
for realmente independente e necessária.

## Paralelismo sem retrabalho

- Dividir por fronteiras de arquivos/domínios e explicitar dependências.
- Não permitir duas pessoas alterarem o mesmo trecho sem acordo de integração.
- Enquanto um PR aguarda CI, executar tarefas independentes e seguras; não
  ficar parado nem iniciar trabalho duplicado.
- Não empilhar PR sem registrar a cadeia. Quando a base mudar, testar o
  resultado integrado; evidência de branch antiga não aprova automaticamente
  a composição nova.
- Um teste falho deve ser reproduzido e classificado: regressão, falha de
  fixture, ambiente, flakiness ou baseline. Nunca apagar/afrouxar assert para
  transformar vermelho em verde sem demonstrar que o contrato do teste está
  errado e obter revisão independente.

## Regra de integração

PR só está pronto quando o diff foi revisado, testes independentes passaram,
revisões obrigatórias foram concluídas e todos os checks requeridos estão
verdes no SHA exato do head. Confirmados esses gates, integrar sem pedir
nova autorização. Bloqueio real, risco de dados, mudança de produto ou
falha de gate exige pausa e relatório objetivo. Nunca force-push nem
rebaseie branches alheias; preservar histórico e main.

## Formato de relatório

- **Estado:** Implementado / Testado / Validado / Integrado / Entregue.
- **Responsáveis:** implementação, homologação, auditoria e release.
- **Código:** PR, branch, SHA e resumo do diff.
- **Verificações:** comando exato, resultado e link/log.
- **CI:** checks e SHA ao qual pertencem.
- **Bloqueios/riscos:** causa, impacto, próximo responsável e ação concreta.
- **Próxima tarefa paralela:** algo seguro e independente, se houver.

Nunca usar "concluído", "aprovado", "mergeado" ou "resolvido" como
sinônimos de "o agente disse que terminou".
