import { estadoJogo } from "../estado/estadoJogo.js";
import { canvas, ctx } from "./canvas.js";

/**
 * Desenha o cronômetro regressivo no canto superior direito durante a partida.
 * Nos últimos 10 segundos aplica translate + rotate + scale no centro da caixa
 * (isolados com save/restore) como alerta visual de fim de tempo.
 */
export function desenharTempo() {
    const segundosTotais = Math.ceil(estadoJogo.tempoRestante / 1000);
    const minutos = Math.floor(segundosTotais / 60);
    const segundos = segundosTotais % 60;
    const textoTempo =
        String(minutos).padStart(2, "0") + ":" + String(segundos).padStart(2, "0");

    const larguraCaixa = 190;
    const alturaCaixa = 64;
    const centroX = canvas.width - larguraCaixa / 2 - 20;
    const centroY = 20 + alturaCaixa / 2;
    const emAlerta = segundosTotais <= 10 && estadoJogo.tempoRestante > 0;

    ctx.save();
    ctx.translate(centroX, centroY);

    if (emAlerta) {
        const anguloAlerta = Math.sin(performance.now() / 70) * 0.05;
        ctx.rotate(anguloAlerta);
        ctx.scale(1.05, 1.05);
    }

    // Caixa de fundo centralizada na nova origem (0, 0)
    ctx.fillStyle = "#00000088";
    ctx.fillRect(-larguraCaixa / 2, -alturaCaixa / 2, larguraCaixa, alturaCaixa);

    // Texto centralizado com textAlign, textBaseline, strokeText e fillText
    ctx.font = "40px Monocraft";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 5;
    ctx.strokeStyle = "#000000";
    ctx.fillStyle = emAlerta ? "#ff5555" : "white";

    ctx.strokeText(textoTempo, 0, 2);
    ctx.fillText(textoTempo, 0, 2);

    ctx.restore();
}

/**
 * Desenha o placar de pontuação total centralizado na parte inferior durante a partida.
 */
export function desenharPontuacao() {
    const textoPontuacao = "Pontos: " + estadoJogo.pontuacaoTotal;

    ctx.save();

    ctx.font = "40px Monocraft";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const metrica = ctx.measureText(textoPontuacao);
    const larguraCaixa = Math.max(260, metrica.width + 48);
    const alturaCaixa = 64;
    const centroX = canvas.width / 2;
    const centroY = canvas.height - alturaCaixa / 2 - 20;

    ctx.fillStyle = "#00000088";
    ctx.fillRect(centroX - larguraCaixa / 2, centroY - alturaCaixa / 2, larguraCaixa, alturaCaixa);

    ctx.lineWidth = 5;
    ctx.strokeStyle = "#000000";
    ctx.fillStyle = "white";
    ctx.strokeText(textoPontuacao, centroX, centroY + 2);
    ctx.fillText(textoPontuacao, centroX, centroY + 2);

    ctx.restore();
}
