const canvas = document.getElementById('Canvas');
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

async function pintarFundo() {
        const fundo = new Image();
        fundo.src = "assets/fundo.png";
        await fundo.decode();

        const sprites = new Image();
        sprites.src = "assets/spritesheet.png";
        await sprites.decode();

        ctx.drawImage(fundo, 0, 0, fundo.width, fundo.height, 
        0, 0, canvas.width, canvas.height);

        ctx.drawImage(sprites, 0, 0, 40, 60, 
        120, 20, 240, 360);
        ctx.drawImage(sprites, 0, 0, 40, 60, 
        360, 140, 240, 360);
        ctx.drawImage(sprites, 0, 0, 40, 60, 
        600, 20, 240, 360);
        ctx.drawImage(sprites, 0, 0, 40, 60, 
        840, 140, 240, 360);
}

pintarFundo();