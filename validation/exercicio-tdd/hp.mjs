// Implementação mínima pós-RED — mesma semântica de vida.ts:
// HP preso em [0, maximo].
export function aplicarDano(atual, delta, maximo) {
  return Math.min(maximo, Math.max(0, atual + delta));
}
