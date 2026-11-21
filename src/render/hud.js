import { estadoJogo } from "../estado/estadoJogo.js";
import { canvas, ctx } from "./canvas.js";

/**
 * Desenha o cronômetro regressivo no canto superior direito durante a partida.
 */
export function desenharTempo() {
    const segundosTotais = Math.ceil(estadoJogo.tempoRestante / 1000);
    const minutos = Math.floor(segundosTotais / 60);
    const segundos = segundosTotais % 60;
    const textoTempo =
        String(minutos).padStart(2, "0") + ":" + String(segundos).padStart(2, "0");

    const larguraCaixa = 190;
    const alturaCaixa = 64;
    const xCaixa = canvas.width - larguraCaixa - 20;
    const yCaixa = 20;

    ctx.fillStyle = "#00000088";
    ctx.fillRect(xCaixa, yCaixa, larguraCaixa, alturaCaixa);

    ctx.font = "40px monocraft";
    ctx.fillStyle = segundosTotais <= 10 ? "#ff5555" : "white";

    const metrica = ctx.measureText(textoTempo);
    ctx.fillText(textoTempo, xCaixa + (larguraCaixa - metrica.width) / 2, yCaixa + 46);
}

/**
 * Desenha o placar de pontuação total centralizado na parte inferior durante a partida.
 */
export function desenharPontuacao() {
    const textoPontuacao = "Pontos: " + estadoJogo.pontuacaoTotal;

    ctx.font = "40px monocraft";
    const metrica = ctx.measureText(textoPontuacao);

    const larguraCaixa = Math.max(260, metrica.width + 48);
    const alturaCaixa = 64;
    const xCaixa = (canvas.width - larguraCaixa) / 2;
    const yCaixa = canvas.height - alturaCaixa - 20;

    ctx.fillStyle = "#00000088";
    ctx.fillRect(xCaixa, yCaixa, larguraCaixa, alturaCaixa);

    ctx.fillStyle = "white";
    ctx.fillText(textoPontuacao, xCaixa + (larguraCaixa - metrica.width) / 2, yCaixa + 46);
}
