import {
    ESTADO_TOUPEIRA,
    SPRITE_ALTURA,
    SPRITE_LARGURA,
    TELAS,
    ULTIMO_FRAME_ANIMACAO,
} from "../config/constantes.js";
import { estadoJogo } from "../estado/estadoJogo.js";
import { canvas, ctx } from "./canvas.js";

/**
 * Mapeia cada estado da toupeira para a linha correspondente no spritesheet:
 * - Linha 0: buraco vazio / toupeira subindo ou descendo
 * - Linha 1: mão batendo na toupeira (acerto)
 * - Linha 2: mão batendo no buraco vazio (erro)
 */
const LINHA_SPRITE_POR_ESTADO = {
    [ESTADO_TOUPEIRA.ESCONDIDA]: 0,
    [ESTADO_TOUPEIRA.SUBINDO]: 0,
    [ESTADO_TOUPEIRA.DESCENDO]: 0,
    [ESTADO_TOUPEIRA.ACERTADA]: 1,
    [ESTADO_TOUPEIRA.ERRO]: 2,
};

/**
 * Desenha a pontuação flutuante ("+85", "+0", etc.) ao lado da toupeira durante a batida.
 */
function desenharPontuacaoFlutuante(indice, gapTopo) {
    const pontuacao = estadoJogo.toupeiras[indice].pontosUltimaBatida;
    const texto = "+" + pontuacao;

    ctx.font = "60px monocraft";
    ctx.fillStyle = pontuacao > 0 ? "#00ff00" : "white";

    const metrica = ctx.measureText(texto);
    const xTexto = Math.min(360 + indice * 240, canvas.width - metrica.width - 20);
    ctx.fillText(texto, xTexto, gapTopo + 100);
}

/**
 * Desenha uma única toupeira, sua tecla indicadora e o feedback visual de batida.
 *
 * @param {number} indice Índice da toupeira (0 a 3)
 * @param {{ sprites: HTMLImageElement, keys: HTMLImageElement }} imagens
 */
export function desenharToupeira(indice, imagens) {
    const toupeira = estadoJogo.toupeiras[indice];

    // Toupeiras ímpares ficam deslocadas 120px para baixo para dar profundidade ao cenário
    const gapTopo = indice % 2 !== 0 ? 120 : 0;

    // Recorte (sx, sy) dentro do spritesheet
    const linhaSprite = LINHA_SPRITE_POR_ESTADO[toupeira.estado];
    const sx = toupeira.frame * SPRITE_LARGURA;
    const sy = linhaSprite * SPRITE_ALTURA;

    // Desenha o sprite da toupeira ampliado em 6x (40x60 -> 240x360)
    ctx.drawImage(
        imagens.sprites,
        sx,
        sy,
        SPRITE_LARGURA,
        SPRITE_ALTURA,
        120 + indice * 240,
        gapTopo,
        240,
        360
    );

    // Durante a partida, desenha a tecla correspondente abaixo de cada buraco
    if (estadoJogo.telaAtual === TELAS.JOGANDO) {
        ctx.drawImage(
            imagens.keys,
            indice * 40,
            0,
            40,
            12,
            150 + indice * 240,
            gapTopo + 372,
            160,
            48
        );
    }

    // Durante a animação de batida, escurece a tecla pressionada e exibe os pontos ganhos
    const estaBatendo =
        toupeira.estado === ESTADO_TOUPEIRA.ACERTADA ||
        toupeira.estado === ESTADO_TOUPEIRA.ERRO;

    if (estaBatendo && toupeira.frame < ULTIMO_FRAME_ANIMACAO) {
        ctx.fillStyle = "#00000088";
        ctx.fillRect(166 + indice * 240, gapTopo + 372, 128, 48);
        desenharPontuacaoFlutuante(indice, gapTopo);
    }
}
