// Simulação de bug reportado: "a soma dos dados da rolagem vem um dado
// a menos quando jogo 4d6".

export function somarRolagem(resultados) {
  // soma todos os resultados — deveria ser trivial
  return resultados.reduce((acc, v) => acc + v, 0);
}

export function dadosDaCampanha(n) {
  // dado de mentira determinístico para reproduzir: [3, 5, 2, 6]
  return Array.from({ length: n }, (_, i) => [3, 5, 2, 6][i % 4]);
}

// Fluxo do "handler" que monta o resumo da mesa:
export function resumoParaChat(n) {
  const dados = dadosDaCampanha(n);
  const total = somarRolagem(dados);
  return { dados, total };
}
