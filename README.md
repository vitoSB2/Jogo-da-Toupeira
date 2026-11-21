# Jogo da Toupeira

Projeto Final da disciplina de **Computação Gráfica (Canvas 2D)** — UESB.

## Integrantes

- **Henrique Oliveira**
- **Vitor Santiago**

## Descrição

**Jogo da Toupeira** é um jogo arcade em pixel art desenvolvido inteiramente com **HTML5 Canvas 2D** e **JavaScript puro** (sem bibliotecas gráficas externas).

Durante uma partida de **1 minuto**, toupeiras surgem aleatoriamente em 4 buracos com frequência cada vez maior conforme o tempo avança. O jogador deve acertá-las antes que o tempo limite de exposição expire e elas retornem ao buraco. A pontuação de cada acerto é calculada proporcionalmente ao **tempo de reflexo** (de 10 a 100 pontos: quanto mais rápido o acerto, maior a pontuação).

## Instruções de uso

### Como executar

Por utilizar módulos ES (`<script type="module">`), abra o projeto usando um servidor local apontando para a pasta raiz (por exemplo, a extensão **Live Server** do VS Code ou via terminal):

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000` no navegador.

### Controles

| Tecla | Ação |
| --- | --- |
| `Enter` | Inicia a partida no menu inicial / retorna ao menu na tela de resultados |
| `A` | Bate na 1ª toupeira |
| `S` | Bate na 2ª toupeira |
| `K` | Bate na 3ª toupeira |
| `L` | Bate na 4ª toupeira |

## Recursos do Canvas 2D utilizados

| Recurso do Canvas | Onde é utilizado (arquivo e linhas) |
| --- | --- |
| Elemento `<canvas>` (`1200x675`) | `index.html` (linha 10) |
| Contexto 2D (`getContext("2d")`) e `imageSmoothingEnabled = false` | `src/render/canvas.js` (linhas 5–9) |
| Carregamento assíncrono de imagens (`Image`, `onload`, `onerror`, `Promise.all`) | `src/recursos/carregadorImagens.js` (linhas 6–27) |
| Desenho de imagens e recorte de spritesheet (`drawImage`) | `src/render/telas.js` (linhas 28–34, 91–101), `src/render/toupeiras.js` (linhas 78–103) |
| Retângulos e preenchimento (`fillStyle`, `fillRect`) | `src/render/telas.js` (linhas 15–16, 58–59), `src/render/hud.js` (linhas 32–33, 67–68), `src/render/toupeiras.js` (linhas 112–113) |
| Renderização de textos (`font`, `textAlign`, `textBaseline`, `measureText`, `strokeText`, `fillText`) | `src/render/telas.js` (linhas 39–47, 61–79), `src/render/hud.js` (linhas 36–44, 57–74), `src/render/toupeiras.js` (linhas 47–55) |
| Isolamento de estado (`save()` e `restore()`) | `src/render/telas.js` (linhas 12, 25, 35, 49, 56, 81), `src/render/hud.js` (linhas 22, 46, 55, 76), `src/render/toupeiras.js` (linhas 42, 57, 111, 114) |
| Transformações (`translate`, `scale`) — pulsação centrada do letreiro | `src/render/telas.js` (linhas 25–35) |
| Transformações (`translate`, `rotate`, `scale`) — alerta do cronômetro nos últimos 10s | `src/render/hud.js` (linhas 22–29) |
| Transformações (`translate`, `rotate`, `scale`) — pontuação flutuante ao bater | `src/render/toupeiras.js` (linhas 42–45) |
| Loop de animação (`requestAnimationFrame`) | `src/main.js` (linhas 23–44) |
| Interatividade por teclado (`keydown`) | `src/entrada/teclado.js` (linhas 11–38) |

## Estrutura de pastas

```text
Jogo-da-Toupeira/
├── index.html                        # Estrutura HTML e elemento <canvas>
├── styles.css                        # Centralização do canvas e fonte Monocraft
├── assets/                           # Imagens, spritesheet e fonte
└── src/
    ├── main.js                       # Ponto de entrada e Game Loop
    ├── config/constantes.js          # Parâmetros, estados e teclas
    ├── estado/estadoJogo.js          # Estado central da partida e das toupeiras
    ├── recursos/carregadorImagens.js # Carregamento assíncrono das imagens
    ├── entrada/teclado.js            # Leitura das teclas do jogador
    ├── logica/
    │   ├── partida.js                # Controle de telas e cronômetro
    │   ├── toupeiras.js              # Subida aleatória, descida e animações
    │   └── pontuacao.js              # Pontuação por reflexo e batidas
    └── render/
        ├── canvas.js                 # Contexto 2D configurado para pixel art
        ├── telas.js                  # Composição do cenário, menu e resultado
        ├── hud.js                    # Cronômetro e placar durante a partida
        └── toupeiras.js              # Desenho das toupeiras e pontuação flutuante
```
