import {
    DURACAO_PARTIDA_MS,
    ESTADO_TOUPEIRA,
    INTERVALO_SUBIDA_INICIAL_MS,
    INTERVALO_SUBIDA_MINIMO_MS,
    TELAS,
    TEMPO_LIMITE_TOUPEIRA_MS,
    ULTIMO_FRAME_ANIMACAO,
} from "../config/constantes.js";
import { estadoJogo } from "../estado/estadoJogo.js";

/**
 * Faz uma toupeira específica começar a subir do buraco e registra o instante da subida.
 * @param {number} indice Índice da toupeira (0 a 3)
 */
export function subirToupeira(indice) {
    const toupeira = estadoJogo.toupeiras[indice];
    toupeira.frame = 0;
    toupeira.estado = ESTADO_TOUPEIRA.SUBINDO;
    toupeira.momentoSubida = performance.now();
}

/**
 * Verifica se alguma toupeira está atualmente na animação de batida.
 * Usado para permitir apenas uma batida por vez.
 */
export function existeBatidaEmAndamento() {
    return estadoJogo.toupeiras.some(
        (toupeira) =>
            toupeira.estado === ESTADO_TOUPEIRA.ACERTADA ||
            toupeira.estado === ESTADO_TOUPEIRA.ERRO
    );
}

/**
 * Faz a toupeira descer de volta para o buraco caso o jogador não a acerte
 * dentro do tempo limite (TEMPO_LIMITE_TOUPEIRA_MS).
 */
export function atualizarDescidas() {
    if (estadoJogo.telaAtual !== TELAS.JOGANDO) {
        return;
    }

    const agora = performance.now();

    for (const toupeira of estadoJogo.toupeiras) {
        const tempoExposta = agora - toupeira.momentoSubida;

        if (toupeira.estado === ESTADO_TOUPEIRA.SUBINDO && tempoExposta >= TEMPO_LIMITE_TOUPEIRA_MS) {
            toupeira.estado = ESTADO_TOUPEIRA.DESCENDO;
        }
    }
}

/**
 * Sorteia aleatoriamente uma toupeira escondida para subir.
 * A frequência de subida aumenta gradualmente conforme o tempo da partida avança.
 */
export function atualizarSubidas() {
    if (estadoJogo.telaAtual !== TELAS.JOGANDO) {
        return;
    }

    const agora = performance.now();
    if (agora < estadoJogo.proximaSubida) {
        return;
    }

    // Seleciona apenas buracos que estão completamente livres (escondidos)
    const indicesDisponiveis = [];
    for (let i = 0; i < estadoJogo.toupeiras.length; i++) {
        if (estadoJogo.toupeiras[i].estado === ESTADO_TOUPEIRA.ESCONDIDA) {
            indicesDisponiveis.push(i);
        }
    }

    if (indicesDisponiveis.length > 0) {
        const sorteado = Math.floor(Math.random() * indicesDisponiveis.length);
        subirToupeira(indicesDisponiveis[sorteado]);
    }

    // Calcula o próximo intervalo interpolando do mais lento para o mais rápido
    const tempoDecorrido = agora - estadoJogo.inicioPartida;
    const progressoPartida = Math.min(1, tempoDecorrido / DURACAO_PARTIDA_MS);
    const intervaloAtual =
        INTERVALO_SUBIDA_INICIAL_MS -
        (INTERVALO_SUBIDA_INICIAL_MS - INTERVALO_SUBIDA_MINIMO_MS) * progressoPartida;

    // Pequena variação aleatória (±15%) para deixar o ritmo mais natural
    const variacao = 0.85 + Math.random() * 0.3;
    estadoJogo.proximaSubida = agora + intervaloAtual * variacao;
}

/**
 * Avança um quadro na animação de cada toupeira conforme seu estado atual.
 * Chamada a cada ciclo do game loop após o desenho do frame atual.
 */
export function avancarAnimacoesToupeiras() {
    for (const toupeira of estadoJogo.toupeiras) {
        if (toupeira.estado === ESTADO_TOUPEIRA.SUBINDO) {
            if (toupeira.frame < ULTIMO_FRAME_ANIMACAO) {
                toupeira.frame++;
            }
        } else if (toupeira.estado === ESTADO_TOUPEIRA.DESCENDO) {
            if (toupeira.frame > 0) {
                toupeira.frame--;
            } else {
                toupeira.estado = ESTADO_TOUPEIRA.ESCONDIDA;
            }
        } else if (
            toupeira.estado === ESTADO_TOUPEIRA.ACERTADA ||
            toupeira.estado === ESTADO_TOUPEIRA.ERRO
        ) {
            if (toupeira.frame < ULTIMO_FRAME_ANIMACAO) {
                toupeira.frame++;
            } else {
                toupeira.estado = ESTADO_TOUPEIRA.ESCONDIDA;
                toupeira.frame = 0;
            }
        }
    }
}
