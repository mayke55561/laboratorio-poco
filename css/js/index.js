let hzAtual = 90;
let ultimoQuadro = 0;
let x = 30;
let direcao = 1;

let quadros = 0;
let inicioMedicao = performance.now();

function escolher(hz) {
  hzAtual = hz;
  const resultado = document.getElementById("resultado");

  if (hz === 60) {
    resultado.textContent = "60 Hz: economia máxima de bateria";
  } else if (hz === 90) {
    resultado.textContent = "90 Hz: equilíbrio perfeito pro dia a dia";
  } else {
    resultado.textContent = "120 Hz: fluidez total pra jogar";
  }
}

function animar(tempo) {
  requestAnimationFrame(animar);

  quadros++;
  if (tempo - inicioMedicao >= 1000) {
    const fps = Math.round(quadros * 1000 / (tempo - inicioMedicao));
    const ms = (1000 / fps).toFixed(1);
    document.getElementById("fps").textContent =
      "Navegador: " + fps + " FPS · " + ms + " ms por quadro";
    quadros = 0;
    inicioMedicao = tempo;
  }

  const intervalo = 1000 / hzAtual;
  if (tempo - ultimoQuadro < intervalo) return;
  ultimoQuadro = tempo;

  const tela = document.getElementById("tela");
  const ctx = tela.getContext("2d");

  x += direcao * (220 / hzAtual);
  if (x > tela.width - 24 || x < 24) direcao *= -1;

  ctx.clearRect(0, 0, tela.width, tela.height);

  ctx.beginPath();
  ctx.arc(x, tela.height / 2, 20, 0, Math.PI * 2);
  ctx.fillStyle = "#ffd54f";
  ctx.fill();
}

requestAnimationFrame(animar);
