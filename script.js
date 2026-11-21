//PREPARAÇÃO DO AMBIENTE DO CANVAS
const canvas = document.getElementById('Canvas');
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

//CRIAÇÃO DE VARIÁVEIS
let menu = 1;
let telaResultado = 0;
let valorResultado = 0;
let ultimoFrame = 0;
const intervaloFrame = 40;
let estadosToupeiras = [0, 0, 0, 0];
let subindoToupeiras = [0, 0, 0, 0];
//1-batendo na toupeira 2-batendo no buraco
let batendoToupeiras = [0, 0, 0, 0];

//CARREGANDO IMAGENS
function carregarImagem(src) {
        return new Promise((resolve, reject) => {
                const imagem = new Image();
                imagem.onload = () => resolve(imagem);
                imagem.onerror = () => reject(new Error("Falha ao carregar " + src));
                imagem.src = src;
        });
}

const fundo = await carregarImagem("assets/fundo.png");
const letreiro = await carregarImagem("assets/letreiro.png");
const sprites = await carregarImagem("assets/spritesheet.png");
const keys = await carregarImagem("assets/keys.png");

//PINTANDO O FUNDO DO JOGO
function pintarFundo() {
        ctx.drawImage(fundo, 0, 0, fundo.width, fundo.height, 
        0, 0, canvas.width, canvas.height);

        //PINTANDO AS TOUPEIRAS
        for(let i=0; i<4; i++)
                pintarToupeira(i);

        //PINTANDO O MENU
        if(menu)
                pintarMenu();
        else if(telaResultado)
                pintarResultado();
}

//PINTANDO CADA TOUPEIRA INDIVIDUALMENTE
function pintarToupeira(nToupeira){
        let gapTopo = 0;
        if(nToupeira%2 != 0)
                gapTopo = 120;

        ctx.drawImage(sprites, estadosToupeiras[nToupeira]*40, batendoToupeiras[nToupeira]*60, 
                40, 60, 120+(nToupeira*240), gapTopo, 240, 360);
        
        //PINTANDO AS TECLAS
        if(!menu)
                ctx.drawImage(keys, nToupeira*40, 0, 40, 12, 
                        150+(nToupeira*240), gapTopo+372, 160, 48);

        //MUDAR O ESTADO DAS SPRITES
        if(subindoToupeiras[nToupeira]==1 && estadosToupeiras[nToupeira]<6)
                estadosToupeiras[nToupeira]++;

        if(batendoToupeiras[nToupeira]>0 && estadosToupeiras[nToupeira]<6){
                estadosToupeiras[nToupeira]++;
                ctx.fillStyle = '#00000088';
                ctx.fillRect(166+(nToupeira*240), gapTopo+372, 128, 48);
                mostrarPontuação(nToupeira, gapTopo);

        } else if(batendoToupeiras[nToupeira]>0 && estadosToupeiras[nToupeira]==6){
                batendoToupeiras[nToupeira]=0;
                estadosToupeiras[nToupeira]=0;
        }
}

//FUNÇÃO PARA PINTAR O MENU INICIAL
function pintarMenu(){
        ctx.fillStyle = '#00000088';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(letreiro, (canvas.width-726)/2, 140, 726, 240);

        ctx.font = '40px monocraft';
        ctx.fillStyle = 'white';
        const metrica = ctx.measureText('Pressione Enter para Jogar');
        ctx.fillText('Pressione Enter para Jogar', (canvas.width-metrica.width)/2, 520);
}

//FUNÇÃO PARA PINTAR O RESULTADO FINAL
function pintarResultado(){
        ctx.fillStyle = '#000000aa';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = '50px monocraft';
        ctx.fillStyle = '#00ff00';
        let metrica = ctx.measureText('Você terminou com '+valorResultado+' Pontos');
        ctx.fillText('Você terminou com '+valorResultado+' Pontos', (canvas.width-metrica.width)/2, 300);

        ctx.font = '40px monocraft';
        ctx.fillStyle = 'white';
        metrica = ctx.measureText('Pressione Enter para Continuar');
        ctx.fillText('Pressione Enter para Continuar', (canvas.width-metrica.width)/2, 520);
}

//FUNÇÃO PARA INICIAR A SUBIDA DAS TOUPEIRAS
function subirToupeira(nToupeira){
        estadosToupeiras[nToupeira]=0;
        subindoToupeiras[nToupeira]=1;
}

//FUNÇÃO PARA COMEÇAR A BATER NAS TOUPEIRAS
function baterToupeira(nToupeira){
        estadosToupeiras[nToupeira]=0;

        if(subindoToupeiras[nToupeira] == 1){
                batendoToupeiras[nToupeira]=1;
                subindoToupeiras[nToupeira]=0;
        }else
                batendoToupeiras[nToupeira]=2;
}

// FUNÇÃO PARA MOSTRAR A PONTUAÇÃO DE BATER NA TOUPEIRA
function mostrarPontuação(nToupeira, gapTopo){
        let pontuacao=0;

        ctx.font = '60px monocraft';
        ctx.fillStyle = 'white';
        ctx.fillText("+"+pontuacao, 360+(nToupeira*240), gapTopo+100);
}

//FUNÇÃO PARA RODAR O LOOP DO JOGO
function renderLoop(timestamp){
        requestAnimationFrame(renderLoop);

        if (timestamp - ultimoFrame < intervaloFrame)
                return;

        ultimoFrame = timestamp;

        pintarFundo();
}

//COMEÇANDO O LOOP
renderLoop();

//EVENT LISTENER PARA LER AS ENTRADAS DO TECLADO
document.addEventListener("keydown", function (event) {
        if (event.code === "Enter"){
                if (menu)
                        menu = 0;
                else if(telaResultado){
                        telaResultado = 0;
                        menu = 1;
                }
        }

        if (event.code === "KeyA" && !menu && batendoToupeiras[1]==0 
                && batendoToupeiras[2]==0 && batendoToupeiras[3]==0)
                baterToupeira(0);
        if (event.code === "KeyS" && !menu && batendoToupeiras[0]==0 
                && batendoToupeiras[2]==0 && batendoToupeiras[3]==0)
                baterToupeira(1);
        if (event.code === "KeyK" && !menu && batendoToupeiras[0]==0 
                && batendoToupeiras[1]==0 && batendoToupeiras[3]==0)
                baterToupeira(2);
        if (event.code === "KeyL" && !menu && batendoToupeiras[0]==0 
                && batendoToupeiras[1]==0 && batendoToupeiras[2]==0)
                baterToupeira(3);
});