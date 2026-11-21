import { INTERVALO_FRAME_MS } from "./config/constantes.js";
import { configurarTeclado } from "./entrada/teclado.js";
import { atualizarTempoPartida } from "./logica/partida.js";
import {
    atualizarDescidas,
    atualizarSubidas,
    avancarAnimacoesToupeiras,
} from "./logica/toupeiras.js";
import { carregarImagens } from "./recursos/carregadorImagens.js";
import { desenharJogo } from "./render/telas.js";

/**
 * Ponto de entrada do jogo:
 * 1. Carrega todas as imagens antes de iniciar.
 * 2. Registra os controles do teclado.
 * 3. Inicia o loop principal (Game Loop) com taxa controlada de quadros.
 */
const imagens = await carregarImagens();
configurarTeclado();

let ultimoFrame = 0;

function gameLoop(timestamp) {
    requestAnimationFrame(gameLoop);

    // Controla a taxa de atualização para rodar aproximadamente a cada 40ms (~25 FPS)
    if (timestamp - ultimoFrame < INTERVALO_FRAME_MS) {
        return;
    }
    ultimoFrame = timestamp;

    // 1. Atualização da lógica da partida
    atualizarTempoPartida();
    atualizarDescidas();
    atualizarSubidas();

    // 2. Renderização do quadro atual no Canvas
    desenharJogo(imagens);

    // 3. Avança os sprites para o próximo quadro da animação
    avancarAnimacoesToupeiras();
}

requestAnimationFrame(gameLoop);
