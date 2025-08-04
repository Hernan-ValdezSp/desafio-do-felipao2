// Função para calcular o nível de rank de um herói baseado em vitórias e derrotas
function calcularNivelRank(vitorias, derrotas) {
  let nivelVitorias = vitorias - derrotas;
  let nivel = "";

  // Determinar o nível com base no saldo
  if (nivelVitorias < 10) {
    nivel = "Ferro";
  } else if (nivelVitorias >= 10 && nivelVitorias <= 20) {
    nivel = "Bronze";
  } else if (nivelVitorias >= 21 && nivelVitorias <= 50) {
    nivel = "Prata";
  } else if (nivelVitorias >= 51 && nivelVitorias <= 80) {
    nivel = "Ouro";
  } else if (nivelVitorias >= 81 && nivelVitorias <= 90) {
    nivel = "Diamante";
  } else if (nivelVitorias >= 91 && nivelVitorias <= 100) {
    nivel = "Lendário";
  } else if (nivelVitorias >= 101) {
    nivel = "Imortal";
  }
    // Mensagem de retorno
  return `O Herói tem de saldo ${nivelVitorias} pontos e está no nível de ${nivel}`;
}

// Pode ser testado com diferentes valores de vitórias e derrotas
let vitorias = 75;
let derrotas = 18;
let resultado = calcularNivelRank(vitorias, derrotas);
console.log(resultado);
