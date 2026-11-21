/**
 * Carrega uma única imagem de forma assíncrona usando Promise.
 * @param {string} caminho Caminho do arquivo de imagem relativo ao index.html
 * @returns {Promise<HTMLImageElement>}
 */
function carregarImagem(caminho) {
    return new Promise((resolve, reject) => {
        const imagem = new Image();
        imagem.onload = () => resolve(imagem);
        imagem.onerror = () => reject(new Error("Falha ao carregar " + caminho));
        imagem.src = caminho;
    });
}

/**
 * Carrega todas as imagens necessárias para o jogo em paralelo.
 */
export async function carregarImagens() {
    const [fundo, letreiro, sprites, keys] = await Promise.all([
        carregarImagem("assets/fundo.png"),
        carregarImagem("assets/letreiro.png"),
        carregarImagem("assets/spritesheet.png"),
        carregarImagem("assets/keys.png"),
    ]);

    return { fundo, letreiro, sprites, keys };
}
