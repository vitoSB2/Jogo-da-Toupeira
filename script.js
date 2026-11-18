const canvas = document.getElementById('Canvas');
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;
let estadosToupeiras = [0, 0, 0, 0];

function carregarImagem(src) {
        return new Promise((resolve, reject) => {
                const imagem = new Image();
                imagem.onload = () => resolve(imagem);
                imagem.onerror = () => reject(new Error("Falha ao carregar " + src));
                imagem.src = src;
        });
}

const fundo = await carregarImagem("assets/fundo.png");
const sprites = await carregarImagem("assets/spritesheet.png");
const keys = await carregarImagem("assets/keys.png");

function pintarFundo() {
        ctx.drawImage(fundo, 0, 0, fundo.width, fundo.height, 
        0, 0, canvas.width, canvas.height);

        for(let i=0; i<4; i++)
                pintarToupeira(i);
}

function pintarToupeira(nToupeira){
        let gapTopo = 0;
        if(nToupeira%2 != 0)
                gapTopo = 120;

        ctx.drawImage(sprites, estadosToupeiras[nToupeira]*40, 0, 40, 60, 
                120+(nToupeira*240), gapTopo, 240, 360);
        
        ctx.drawImage(keys, nToupeira*40, 0, 40, 12, 
                150+(nToupeira*240), gapTopo+372, 160, 48);
}

pintarFundo();