import { TECLAS_TOUPEIRAS, TELAS } from "../config/constantes.js";
import { estadoJogo } from "../estado/estadoJogo.js";
import { iniciarPartida, voltarAoMenu } from "../logica/partida.js";
import { baterToupeira } from "../logica/pontuacao.js";
import { existeBatidaEmAndamento } from "../logica/toupeiras.js";

/**
 * Registra o ouvinte de teclado responsável pela navegação entre telas (Enter)
 * e pelas batidas nas toupeiras (teclas A, S, K e L).
 */
export function configurarTeclado() {
    document.addEventListener("keydown", (event) => {
        // Ignora repetição automática quando o jogador mantém a tecla pressionada
        if (event.repeat) {
            return;
        }

        // Navegação entre telas com Enter
        if (event.code === "Enter") {
            if (estadoJogo.telaAtual === TELAS.MENU) {
                iniciarPartida();
            } else if (estadoJogo.telaAtual === TELAS.RESULTADO) {
                voltarAoMenu();
            }
            return;
        }

        // Durante a partida, verifica se uma das teclas de batida (A, S, K, L) foi pressionada
        if (estadoJogo.telaAtual !== TELAS.JOGANDO || existeBatidaEmAndamento()) {
            return;
        }

        const indiceToupeira = TECLAS_TOUPEIRAS.indexOf(event.code);
        if (indiceToupeira !== -1) {
            baterToupeira(indiceToupeira);
        }
    });
}
