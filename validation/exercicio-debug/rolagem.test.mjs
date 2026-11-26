import test from "node:test";
import assert from "node:assert/strict";
import { dadosDaCampanha, resumoParaChat } from "./rolagem.mjs";

test("pedido de N dados retorna exatamente N resultados", () => {
  assert.equal(dadosDaCampanha(4).length, 4);
  assert.equal(dadosDaCampanha(2).length, 2);
  assert.equal(dadosDaCampanha(1).length, 1);
});

test("resumo de 4 dados soma os 4 valores", () => {
  const r = resumoParaChat(4);
  assert.equal(r.dados.length, 4);
  assert.equal(r.total, 16); // 3+5+2+6
});
