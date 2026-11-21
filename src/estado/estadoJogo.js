import {
    DURACAO_PARTIDA_MS,
    ESTADO_TOUPEIRA,
    TELAS,
    TOTAL_TOUPEIRAS,
} from "../config/constantes.js";

/**
 * Cria o estado inicial de uma única toupeira.
 */
function criarToupeira() {
    return {
        frame: 0,                          // Quadro atual da animação (0 a 6)
        estado: ESTADO_TOUPEIRA.ESCONDIDA, // Estado atual no ciclo de vida
        momentoSubida: 0,                  // Instante (ms) em que a toupeira começou a subir
        pontosUltimaBatida: 0,             // Pontos exibidos sobre a toupeira após uma batida
    };
}

/**
 * Estado global compartilhado entre a lógica e a renderização do jogo.
 */
export const estadoJogo = {
    telaAtual: TELAS.MENU,
    pontuacaoTotal: 0,

    // Controle de tempo da partida
    inicioPartida: 0,
    tempoRestante: DURACAO_PARTIDA_MS,
    proximaSubida: 0,

    // Lista com as 4 toupeiras do tabuleiro
    toupeiras: Array.from({ length: TOTAL_TOUPEIRAS }, criarToupeira),
};

/**
 * Restaura todas as toupeiras para o estado inicial (escondidas no buraco).
 */
export function resetarToupeiras() {
    for (let i = 0; i < estadoJogo.toupeiras.length; i++) {
        estadoJogo.toupeiras[i] = criarToupeira();
    }
}
