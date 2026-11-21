/**
 * Obtém o elemento <canvas> e configura o contexto 2D.
 * imageSmoothingEnabled = false preserva a nitidez da pixel art ao escalar sprites.
 */
export const canvas = document.getElementById("Canvas");

/** @type {CanvasRenderingContext2D} */
export const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;
