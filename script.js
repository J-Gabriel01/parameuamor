const linhas = [
  { texto: "28.12.2025 - 28.12.2026", classe: "linha-data", pausaDepois: 600 },
  { texto: "1 ano", pausaDepois: 500 },
  { texto: "12 meses", pausaDepois: 500 },
  { texto: "52 semanas", pausaDepois: 500 },
  { texto: "365 dias", pausaDepois: 500 },
  { texto: "8.760 horas", pausaDepois: 500 },
  { texto: "525.600 minutos", pausaDepois: 500 },
  { texto: "31.536.000 segundos", pausaDepois: 800 },
  { texto: "O tempo desde que pude sorrir novamente...", classe: "linha-destaque", pausaDepois: 700 },
  { texto: "O tempo desde que conheci o amor da minha vida...", classe: "linha-destaque", pausaDepois: 700 },
  { texto: "Aperte o botão", classe: "linha-destaque", pausaDepois: 400 }
];

const terminal = document.getElementById("terminal");
const botao = document.getElementById("meu-botao");
const velocidadeDigitacao = 45;

let indiceLinha = 0;
let indiceLetra = 0;
let paragrafoAtual = null;

function digitar() {
  if (indiceLinha < linhas.length) {
    const itemAtual = linhas[indiceLinha];

    if (indiceLetra === 0) {
      const cursorAntigo = document.querySelector(".cursor");
      if (cursorAntigo) cursorAntigo.classList.remove("cursor");

      paragrafoAtual = document.createElement("div");
      paragrafoAtual.classList.add("cursor");
      if (itemAtual.classe) {
        paragrafoAtual.classList.add(itemAtual.classe);
      }
      terminal.appendChild(paragrafoAtual);
    }

    if (indiceLetra < itemAtual.texto.length) {
      paragrafoAtual.textContent += itemAtual.texto.charAt(indiceLetra);
      indiceLetra++;
      setTimeout(digitar, velocidadeDigitacao);
    } else {
      indiceLinha++;
      indiceLetra = 0;
      setTimeout(digitar, itemAtual.pausaDepois);
    }
  } else {
    botao.classList.add("mostrar");
  }
}

window.onload = () => {
  setTimeout(digitar, 500);
};