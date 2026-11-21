import {
    ESTADO_TOUPEIRA,
    PONTUACAO_MAXIMA,
    PONTUACAO_MINIMA,
    TEMPO_LIMITE_TOUPEIRA_MS,
} from "../config/constantes.js";
import { estadoJogo } from "../estado/estadoJogo.js";

/**
 * Calcula quantos pontos o jogador ganha com base no tempo de reflexo.
 * Quanto menor o tempo entre a toupeira subir e ser acertada, maior a pontuação.
 *
 * @param {number} tempoReflexoMs Tempo decorrido desde a subida (em ms)
 * @returns {number} Pontuação inteira entre PONTUACAO_MINIMA e PONTUACAO_MAXIMA
 */
export function calcularPontosPorReflexo(tempoReflexoMs) {
    const fatorRapidez = Math.max(0, 1 - tempoReflexoMs / TEMPO_LIMITE_TOUPEIRA_MS);
    const faixaPontos = PONTUACAO_MAXIMA - PONTUACAO_MINIMA;

    return Math.round(PONTUACAO_MINIMA + faixaPontos * fatorRapidez);
}

/**
 * Processa a tentativa de bater na toupeira do buraco escolhido.
 * - Se ela estiver levantada (SUBINDO): contabiliza acerto e calcula pontos por reflexo.
 * - Caso contrário: contabiliza erro (batida no buraco vazio, +0 pontos).
 *
 * @param {number} indice Índice da toupeira (0 a 3)
 */
export function baterToupeira(indice) {
    const toupeira = estadoJogo.toupeiras[indice];
    toupeira.frame = 0;

    if (toupeira.estado === ESTADO_TOUPEIRA.SUBINDO) {
        const tempoReflexo = performance.now() - toupeira.momentoSubida;
        const pontosGanhos = calcularPontosPorReflexo(tempoReflexo);

        estadoJogo.pontuacaoTotal += pontosGanhos;
        toupeira.pontosUltimaBatida = pontosGanhos;
        toupeira.estado = ESTADO_TOUPEIRA.ACERTADA;
    } else {
        toupeira.pontosUltimaBatida = 0;
        toupeira.estado = ESTADO_TOUPEIRA.ERRO;
    }
}
