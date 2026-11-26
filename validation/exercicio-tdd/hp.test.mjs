// Exercício TDD — validação da skill test-driven-development.
// RED primeiro: este teste foi escrito ANTES de hp.mjs existir.
import test from "node:test";
import assert from "node:assert/strict";
import { aplicarDano } from "./hp.mjs";

test("dano reduz HP sem ficar negativo", () => {
  assert.equal(aplicarDano(50, -30, 100), 20);
});

test("dano nunca leva HP abaixo de zero", () => {
  assert.equal(aplicarDano(10, -50, 100), 0);
});

test("recuperação nunca passa do máximo", () => {
  assert.equal(aplicarDano(90, 50, 100), 100);
});

test("HP máximo zero é válido e absorve qualquer delta", () => {
  assert.equal(aplicarDano(0, 10, 0), 0);
});
