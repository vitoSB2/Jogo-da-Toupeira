/**
 * Configurações gerais e constantes do jogo.
 * Centralizar estes valores facilita ajustar o balanceamento e entender as regras.
 */

// Controle da taxa de quadros (~25 FPS -> 1000ms / 40ms)
export const INTERVALO_FRAME_MS = 30;

// Duração total de uma partida (1 minuto)
export const DURACAO_PARTIDA_MS = 60000;

// Frequência de subida das toupeiras (diminui o intervalo ao longo da partida)
export const INTERVALO_SUBIDA_INICIAL_MS = 1500;
export const INTERVALO_SUBIDA_MINIMO_MS = 350;
export const ATRASO_PRIMEIRA_SUBIDA_MS = 600;

// Tempo máximo que uma toupeira fica levantada antes de voltar para o buraco
export const TEMPO_LIMITE_TOUPEIRA_MS = 2000;

// Pontuação por tempo de reflexo
export const PONTUACAO_MAXIMA = 100;
export const PONTUACAO_MINIMA = 10;

// Quantidade de buracos/toupeiras e teclas correspondentes
export const TOTAL_TOUPEIRAS = 4;
export const TECLAS_TOUPEIRAS = ["KeyA", "KeyS", "KeyK", "KeyL"];

// Configurações do spritesheet (assets/spritesheet.png)
export const SPRITE_LARGURA = 40;
export const SPRITE_ALTURA = 60;
export const ULTIMO_FRAME_ANIMACAO = 6;

// Telas possíveis do jogo
export const TELAS = {
    MENU: "menu",
    JOGANDO: "jogando",
    RESULTADO: "resultado",
};

// Estados possíveis de cada toupeira
export const ESTADO_TOUPEIRA = {
    ESCONDIDA: "escondida",
    SUBINDO: "subindo",
    DESCENDO: "descendo",
    ACERTADA: "acertada",
    ERRO: "erro",
};
