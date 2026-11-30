import { TELAS, TOTAL_TOUPEIRAS } from "../config/constantes.js";
import { estadoJogo } from "../estado/estadoJogo.js";
import { canvas, ctx } from "./canvas.js";
import { desenharPontuacao, desenharTempo } from "./hud.js";
import { desenharToupeira } from "./toupeiras.js";

/**
 * Desenha a tela de menu inicial sobre o cenário do jogo.
 * Aplica translate + scale (isolados com save/restore) para pulsar o letreiro pelo centro.
 */
function desenharMenu(imagens) {
    ctx.save();

    // Camada escura semitransparente sobre o cenário
    ctx.fillStyle = "#000000aa";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Letreiro com pulsação suave centrada usando translate e scale
    const larguraLetreiro = 726;
    const alturaLetreiro = 240;
    const centroX = canvas.width / 2;
    const centroY = 140 + alturaLetreiro / 2;
    const escala = 1 + Math.sin(performance.now() / 500) * 0.04;

    ctx.save();
    ctx.translate(centroX, centroY);
    ctx.scale(escala, escala);
    ctx.drawImage(
        imagens.letreiro,
        -larguraLetreiro / 2,
        -alturaLetreiro / 2,
        larguraLetreiro,
        alturaLetreiro
    );
    ctx.restore();

    // Instrução inicial com contorno (strokeText) e preenchimento (fillText)
    const texto = "Pressione Enter para Jogar";
    ctx.font = "40px Monocraft";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#000000";
    ctx.fillStyle = "white";

    ctx.strokeText(texto, canvas.width / 2, 520);
    ctx.fillText(texto, canvas.width / 2, 520);

    ctx.restore();
}

/**
 * Desenha a tela de resultados exibida ao final do tempo de partida.
 */
function desenharResultado() {
    ctx.save();

    ctx.fillStyle = "#000000aa";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "#000000";

    // Pontuação final
    ctx.save();
    const escala = 1 + Math.sin(performance.now() / 300) * 0.01;
    ctx.scale(escala, escala);
    const textoPontos = "Você terminou com " + estadoJogo.pontuacaoTotal + " Pontos";
    ctx.font = "50px Monocraft";
    ctx.lineWidth = 8;
    ctx.fillStyle = "#00ff00";
    ctx.strokeText(textoPontos, canvas.width / 2, 280);
    ctx.fillText(textoPontos, canvas.width / 2, 280);
    ctx.restore();

    // Instrução para voltar ao menu
    const textoContinuar = "Pressione Enter para Continuar";
    ctx.font = "40px Monocraft";
    ctx.lineWidth = 6;
    ctx.fillStyle = "white";
    ctx.strokeText(textoContinuar, canvas.width / 2, 520);
    ctx.fillText(textoContinuar, canvas.width / 2, 520);

    ctx.restore();
}

/**
 * Desenha um quadro completo do jogo em camadas:
 * 1. Fundo
 * 2. Toupeiras e teclas
 * 3. Sobreposição correspondente à tela atual (Menu, Resultado ou HUD da partida)
 */
export function desenharJogo(imagens) {
    ctx.drawImage(
        imagens.fundo,
        0,
        0,
        imagens.fundo.width,
        imagens.fundo.height,
        0,
        0,
        canvas.width,
        canvas.height
    );

    for (let i = 0; i < TOTAL_TOUPEIRAS; i++) {
        desenharToupeira(i, imagens);
    }

    if (estadoJogo.telaAtual === TELAS.MENU) {
        desenharMenu(imagens);
    } else if (estadoJogo.telaAtual === TELAS.RESULTADO) {
        desenharResultado();
    } else {
        desenharTempo();
        desenharPontuacao();
    }
}
