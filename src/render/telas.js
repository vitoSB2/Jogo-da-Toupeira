import { TELAS, TOTAL_TOUPEIRAS } from "../config/constantes.js";
import { estadoJogo } from "../estado/estadoJogo.js";
import { canvas, ctx } from "./canvas.js";
import { desenharPontuacao, desenharTempo } from "./hud.js";
import { desenharToupeira } from "./toupeiras.js";

/**
 * Desenha a tela de menu inicial sobre o cenário do jogo.
 */
function desenharMenu(imagens) {
    ctx.fillStyle = "#00000088";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(imagens.letreiro, (canvas.width - 726) / 2, 140, 726, 240);

    ctx.font = "40px monocraft";
    ctx.fillStyle = "white";
    const texto = "Pressione Enter para Jogar";
    const metrica = ctx.measureText(texto);
    ctx.fillText(texto, (canvas.width - metrica.width) / 2, 520);
}

/**
 * Desenha a tela de resultados exibida ao final do tempo de partida.
 */
function desenharResultado() {
    ctx.fillStyle = "#000000aa";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = "50px monocraft";
    ctx.fillStyle = "#00ff00";
    const textoPontos = "Você terminou com " + estadoJogo.pontuacaoTotal + " Pontos";
    let metrica = ctx.measureText(textoPontos);
    ctx.fillText(textoPontos, (canvas.width - metrica.width) / 2, 300);

    ctx.font = "40px monocraft";
    ctx.fillStyle = "white";
    const textoContinuar = "Pressione Enter para Continuar";
    metrica = ctx.measureText(textoContinuar);
    ctx.fillText(textoContinuar, (canvas.width - metrica.width) / 2, 520);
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
