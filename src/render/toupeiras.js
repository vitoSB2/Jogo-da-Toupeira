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
 * Usa save/restore com translate, rotate e scale para criar o efeito de impacto e subida.
 */
function desenharPontuacaoFlutuante(indice, gapTopo) {
    const toupeira = estadoJogo.toupeiras[indice];
    const pontuacao = toupeira.pontosUltimaBatida;
    const texto = "+" + pontuacao;

    const progresso = toupeira.frame / ULTIMO_FRAME_ANIMACAO;
    const deslocamentoY = progresso * 30;
    const escala = 0.85 + Math.sin(progresso * Math.PI) * 0.3;
    const angulo = pontuacao > 0 ? -0.12 : 0.08;

    const xCentro = Math.min(340 + indice * 240, canvas.width - 110);
    const yCentro = gapTopo + 100 - deslocamentoY;

    ctx.save();
    ctx.translate(xCentro, yCentro);
    ctx.rotate(angulo);
    ctx.scale(escala, escala);

    ctx.font = "60px Monocraft";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 8;
    ctx.strokeStyle = "#000000";
    ctx.fillStyle = pontuacao > 0 ? "#00ff00" : "white";

    ctx.strokeText(texto, 0, 0);
    ctx.fillText(texto, 0, 0);

    ctx.restore();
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
        ctx.save();
        ctx.fillStyle = "#00000088";
        ctx.fillRect(166 + indice * 240, gapTopo + 372, 128, 48);
        ctx.restore();

        desenharPontuacaoFlutuante(indice, gapTopo);
    }
}
