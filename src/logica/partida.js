import {
    ATRASO_PRIMEIRA_SUBIDA_MS,
    DURACAO_PARTIDA_MS,
    TELAS,
} from "../config/constantes.js";
import { estadoJogo, resetarToupeiras } from "../estado/estadoJogo.js";

/**
 * Inicia uma nova partida, zerando pontuação, cronômetro e estado das toupeiras.
 */
export function iniciarPartida() {
    const agora = performance.now();

    estadoJogo.telaAtual = TELAS.JOGANDO;
    estadoJogo.pontuacaoTotal = 0;
    estadoJogo.inicioPartida = agora;
    estadoJogo.tempoRestante = DURACAO_PARTIDA_MS;
    estadoJogo.proximaSubida = agora + ATRASO_PRIMEIRA_SUBIDA_MS;

    resetarToupeiras();
}

/**
 * Retorna da tela de resultados para o menu inicial.
 */
export function voltarAoMenu() {
    estadoJogo.telaAtual = TELAS.MENU;
    resetarToupeiras();
}

/**
 * Atualiza o cronômetro da partida usando performance.now() para manter precisão
 * independente de variações na taxa de quadros. Ao zerar, abre a tela de resultados.
 */
export function atualizarTempoPartida() {
    if (estadoJogo.telaAtual !== TELAS.JOGANDO) {
        return;
    }

    const tempoDecorrido = performance.now() - estadoJogo.inicioPartida;
    estadoJogo.tempoRestante = Math.max(0, DURACAO_PARTIDA_MS - tempoDecorrido);

    if (estadoJogo.tempoRestante === 0) {
        estadoJogo.telaAtual = TELAS.RESULTADO;
        resetarToupeiras();
    }
}
