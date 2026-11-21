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

const duracaoPartida = 60000;
let inicioPartida = 0;
let tempoRestante = duracaoPartida;

const intervaloSubidaInicial = 1500;
const intervaloSubidaMinimo = 350;
let proximaSubida = 0;

const tempoLimiteToupeira = 2000;
const pontuacaoMaxima = 100;
const pontuacaoMinima = 10;

let estadosToupeiras = [0, 0, 0, 0];
let subindoToupeiras = [0, 0, 0, 0];
let descendoToupeiras = [0, 0, 0, 0];
//1-batendo na toupeira 2-batendo no buraco
let batendoToupeiras = [0, 0, 0, 0];
let tempoSubidaToupeiras = [0, 0, 0, 0];
let pontosUltimaBatida = [0, 0, 0, 0];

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

//PINTANDO O FUNDO DO JOGO
function pintarFundo() {
        ctx.drawImage(fundo, 0, 0, fundo.width, fundo.height, 
        0, 0, canvas.width, canvas.height);

        //PINTANDO AS TOUPEIRAS
        for(let i=0; i<4; i++)
                pintarToupeira(i);

        //PINTANDO O MENU, RESULTADO OU HUD DA PARTIDA
        if(menu)
                pintarMenu();
        else if(telaResultado)
                pintarResultado();
        else{
                pintarTempo();
                pintarPontuacao();
        }
}

//FUNÇÃO PARA PINTAR A PONTUAÇÃO TOTAL DURANTE A PARTIDA
function pintarPontuacao(){
        const textoPontuacao = 'Pontos: ' + valorResultado;

        ctx.font = '40px monocraft';
        const metrica = ctx.measureText(textoPontuacao);
        const larguraCaixa = Math.max(260, metrica.width + 48);
        const alturaCaixa = 64;
        const xCaixa = (canvas.width - larguraCaixa) / 2;
        const yCaixa = canvas.height - alturaCaixa - 20;

        ctx.fillStyle = '#00000088';
        ctx.fillRect(xCaixa, yCaixa, larguraCaixa, alturaCaixa);

        ctx.fillStyle = 'white';
        ctx.fillText(textoPontuacao, xCaixa + (larguraCaixa - metrica.width) / 2, yCaixa + 46);
}

//FUNÇÃO PARA PINTAR O CRONÔMETRO NA TELA
function pintarTempo(){
        const segundosTotais = Math.ceil(tempoRestante / 1000);
        const minutos = Math.floor(segundosTotais / 60);
        const segundos = segundosTotais % 60;
        const textoTempo = String(minutos).padStart(2, '0') + ':' + String(segundos).padStart(2, '0');

        const larguraCaixa = 190;
        const alturaCaixa = 64;
        const xCaixa = canvas.width - larguraCaixa - 20;
        const yCaixa = 20;

        ctx.fillStyle = '#00000088';
        ctx.fillRect(xCaixa, yCaixa, larguraCaixa, alturaCaixa);

        ctx.font = '40px monocraft';
        ctx.fillStyle = segundosTotais <= 10 ? '#ff5555' : 'white';
        const metrica = ctx.measureText(textoTempo);
        ctx.fillText(textoTempo, xCaixa + (larguraCaixa - metrica.width) / 2, yCaixa + 46);
}

//PINTANDO CADA TOUPEIRA INDIVIDUALMENTE
function pintarToupeira(nToupeira){
        let gapTopo = 0;
        if(nToupeira%2 != 0)
                gapTopo = 120;

        //PINTAR A TOUPEIRA EM SI
        ctx.drawImage(sprites, estadosToupeiras[nToupeira]*40, batendoToupeiras[nToupeira]*60, 
                40, 60, 120+(nToupeira*240), gapTopo, 240, 360);
        
        //PINTANDO AS TECLAS
        if(!menu && !telaResultado)
                ctx.drawImage(keys, nToupeira*40, 0, 40, 12, 
                        150+(nToupeira*240), gapTopo+372, 160, 48);

        //MUDAR O ESTADO DAS SPRITES
        if(subindoToupeiras[nToupeira]==1 && estadosToupeiras[nToupeira]<6)
                estadosToupeiras[nToupeira]++;

        if(descendoToupeiras[nToupeira]==1 && estadosToupeiras[nToupeira]>0)
                estadosToupeiras[nToupeira]--;
        else if(descendoToupeiras[nToupeira]==1 && estadosToupeiras[nToupeira]==0)
                descendoToupeiras[nToupeira]=0;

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
        descendoToupeiras[nToupeira]=0;
        tempoSubidaToupeiras[nToupeira]=performance.now();
}

//FUNÇÃO PARA COMEÇAR A BATER NAS TOUPEIRAS
function baterToupeira(nToupeira){
        estadosToupeiras[nToupeira]=0;
        descendoToupeiras[nToupeira]=0;

        if(subindoToupeiras[nToupeira] == 1){
                const tempoReflexo = performance.now() - tempoSubidaToupeiras[nToupeira];
                const fatorRapidez = Math.max(0, 1 - tempoReflexo / tempoLimiteToupeira);
                const pontosGanhos = Math.round(pontuacaoMinima + (pontuacaoMaxima - pontuacaoMinima) * fatorRapidez);

                valorResultado += pontosGanhos;
                pontosUltimaBatida[nToupeira] = pontosGanhos;

                batendoToupeiras[nToupeira]=1;
                subindoToupeiras[nToupeira]=0;
        }else{
                pontosUltimaBatida[nToupeira] = 0;
                batendoToupeiras[nToupeira]=2;
        }
}

// FUNÇÃO PARA MOSTRAR A PONTUAÇÃO DE BATER NA TOUPEIRA
function mostrarPontuação(nToupeira, gapTopo){
        const pontuacao = pontosUltimaBatida[nToupeira];
        const texto = "+" + pontuacao;

        ctx.font = '60px monocraft';
        ctx.fillStyle = pontuacao > 0 ? '#00ff00' : 'white';
        const metrica = ctx.measureText(texto);
        const xTexto = Math.min(360 + (nToupeira * 240), canvas.width - metrica.width - 20);
        ctx.fillText(texto, xTexto, gapTopo + 100);
}

//FUNÇÃO PARA INICIAR UMA NOVA PARTIDA
function iniciarPartida(){
        menu = 0;
        telaResultado = 0;
        valorResultado = 0;
        inicioPartida = performance.now();
        tempoRestante = duracaoPartida;
        proximaSubida = inicioPartida + 600;
        estadosToupeiras = [0, 0, 0, 0];
        subindoToupeiras = [0, 0, 0, 0];
        descendoToupeiras = [0, 0, 0, 0];
        batendoToupeiras = [0, 0, 0, 0];
        tempoSubidaToupeiras = [0, 0, 0, 0];
        pontosUltimaBatida = [0, 0, 0, 0];
}

//FUNÇÃO PARA ATUALIZAR O TEMPO DA PARTIDA
function atualizarTempo(){
        if (menu || telaResultado)
                return;

        const tempoDecorrido = performance.now() - inicioPartida;
        tempoRestante = Math.max(0, duracaoPartida - tempoDecorrido);

        if (tempoRestante === 0){
                telaResultado = 1;
                estadosToupeiras = [0, 0, 0, 0];
                subindoToupeiras = [0, 0, 0, 0];
                descendoToupeiras = [0, 0, 0, 0];
                batendoToupeiras = [0, 0, 0, 0];
                tempoSubidaToupeiras = [0, 0, 0, 0];
                pontosUltimaBatida = [0, 0, 0, 0];
        }
}

//FUNÇÃO PARA FAZER A TOUPEIRA DESCER SE O TEMPO LIMITE DE ACERTO EXPIRAR
function atualizarDescidas(){
        if (menu || telaResultado)
                return;

        const agora = performance.now();
        for (let i = 0; i < 4; i++) {
                if (subindoToupeiras[i] === 1 && agora - tempoSubidaToupeiras[i] >= tempoLimiteToupeira) {
                        subindoToupeiras[i] = 0;
                        descendoToupeiras[i] = 1;
                }
        }
}

//FUNÇÃO PARA SUBIR TOUPEIRAS ALEATORIAMENTE COM FREQUÊNCIA CRESCENTE
function atualizarSubidas(){
        if (menu || telaResultado)
                return;

        const agora = performance.now();
        if (agora < proximaSubida)
                return;

        const disponiveis = [];
        for (let i = 0; i < 4; i++) {
                if (subindoToupeiras[i] === 0 && descendoToupeiras[i] === 0 && batendoToupeiras[i] === 0)
                        disponiveis.push(i);
        }

        if (disponiveis.length > 0) {
                const indiceAleatorio = Math.floor(Math.random() * disponiveis.length);
                subirToupeira(disponiveis[indiceAleatorio]);
        }

        const tempoDecorrido = agora - inicioPartida;
        const progresso = Math.min(1, tempoDecorrido / duracaoPartida);
        const intervaloAtual = intervaloSubidaInicial - (intervaloSubidaInicial - intervaloSubidaMinimo) * progresso;
        const variacao = 0.85 + Math.random() * 0.3;

        proximaSubida = agora + intervaloAtual * variacao;
}

//FUNÇÃO PARA RODAR O LOOP DO JOGO
function renderLoop(timestamp){
        requestAnimationFrame(renderLoop);

        if (timestamp - ultimoFrame < intervaloFrame)
                return;

        ultimoFrame = timestamp;

        atualizarTempo();
        atualizarDescidas();
        atualizarSubidas();
        pintarFundo();
}

//COMEÇANDO O LOOP
requestAnimationFrame(renderLoop);

//EVENT LISTENER PARA LER AS ENTRADAS DO TECLADO
document.addEventListener("keydown", function (event) {
        if (event.repeat)
                return;

        if (event.code === "Enter"){
                if (menu)
                        iniciarPartida();
                else if(telaResultado){
                        telaResultado = 0;
                        menu = 1;
                }
        }

        const nenhumaBatendo = batendoToupeiras[0]==0 && batendoToupeiras[1]==0 
                && batendoToupeiras[2]==0 && batendoToupeiras[3]==0;

        if (event.code === "KeyA" && !menu && !telaResultado && nenhumaBatendo)
                baterToupeira(0);
        if (event.code === "KeyS" && !menu && !telaResultado && nenhumaBatendo)
                baterToupeira(1);
        if (event.code === "KeyK" && !menu && !telaResultado && nenhumaBatendo)
                baterToupeira(2);
        if (event.code === "KeyL" && !menu && !telaResultado && nenhumaBatendo)
                baterToupeira(3);
});