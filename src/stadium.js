// Estadio y césped vistos de frente, dibujados a lo largo de toda la cancha.
import { center, goalLine, ground, height, width } from './field.js';

const ink = '#1b1740';
const shirts = ['#e4483f', '#f2872f', '#f7c948', '#3f7fc4', '#5aa46a', '#8a6bb8', '#e9e6dc'];
const skins = ['#f1b98a', '#d99a6c', '#a86f4c'];
const boards = ['#d8433f', '#2f6fae', '#ee8230', '#f4cd46', '#2b3a70'];
const grassTop = ground - 35;

function rect(ctx, x, y, w, h, fill, line = 0) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  if (line) {
    ctx.lineWidth = line;
    ctx.strokeStyle = ink;
    ctx.strokeRect(x, y, w, h);
  }
}

// Azar repetible: el público es el mismo en todos los partidos.
function random(seed) {
  return () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 2 ** 32);
}

function sky(ctx, rng) {
  const fill = ctx.createLinearGradient(0, 0, 0, 260);
  fill.addColorStop(0, '#15112f');
  fill.addColorStop(1, '#2b2358');
  rect(ctx, 0, 0, width, grassTop, fill);
  ctx.fillStyle = '#8fa0d0';
  for (let i = 0; i < 70; i++) ctx.fillRect(rng() * width, rng() * 170, 3, 3);
}

function floodlight(ctx, x) {
  rect(ctx, x - 26, 150, 10, 75, '#59617f', 3);
  rect(ctx, x + 16, 150, 10, 75, '#59617f', 3);
  rect(ctx, x - 68, 82, 136, 72, '#8d96b4', 4);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      rect(ctx, x - 59 + col * 24, 91 + row * 20, 18, 14, '#fff3b0');
    }
  }
}

function roof(ctx) {
  rect(ctx, 0, 215, width, 85, '#2c3556');
  rect(ctx, 0, 208, width, 18, '#9aa3bd', 3);
  for (let x = 0; x <= width; x += 240) rect(ctx, x - 7, 226, 14, 74, '#59617f', 3);
}

function spectator(ctx, x, y, rng) {
  ctx.lineWidth = 2;
  ctx.strokeStyle = ink;
  ctx.fillStyle = shirts[Math.floor(rng() * shirts.length)];
  ctx.beginPath();
  ctx.roundRect(x - 9, y, 18, 20, [8, 8, 0, 0]);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = skins[Math.floor(rng() * skins.length)];
  ctx.beginPath();
  ctx.arc(x, y - 4, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

// Gradería: bloques de público separados por escaleras cada 360.
function tier(ctx, top, rows, rng) {
  const rowHeight = 30;
  rect(ctx, 0, top, width, rows * rowHeight + 8, '#4a4f6e');
  for (let row = 0; row < rows; row++) {
    const y = top + 16 + row * rowHeight;
    for (let x = 12; x < width; x += 21) {
      if (x % 360 > 300) continue;
      spectator(ctx, x + (row % 2) * 6, y + rng() * 3, rng);
    }
  }
  for (let x = 312; x < width; x += 360) {
    rect(ctx, x, top, 48, rows * rowHeight + 8, '#7b829e', 3);
    for (let y = top + 14; y < top + rows * rowHeight; y += 15) rect(ctx, x, y, 48, 3, ink);
  }
}

function hoardings(ctx) {
  for (let i = 0; i * 192 < width; i++) {
    rect(ctx, i * 192, grassTop - 62, 192, 62, boards[i % boards.length], 4);
  }
}

function pitch(ctx) {
  const stripe = 160;
  for (let i = 0; i * stripe < width; i++) {
    rect(ctx, i * stripe, grassTop, stripe, height - grassTop, i % 2 ? '#569544' : '#66a64b');
  }
  // Sombra junto a las vallas.
  rect(ctx, 0, grassTop, width, 10, 'rgba(19, 19, 46, .28)');
  ctx.strokeStyle = 'rgba(255, 255, 255, .75)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, grassTop + 18);
  ctx.lineTo(width, grassTop + 18);
  // Medio campo, líneas de gol y áreas.
  for (const x of [center, goalLine, width - goalLine, goalLine + 330, width - goalLine - 330]) {
    ctx.moveTo(x, grassTop + 18);
    ctx.lineTo(x, height);
  }
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(center, ground + 40, 210, 62, 0, 0, Math.PI * 2);
  ctx.stroke();
}

export function drawStadium(ctx) {
  const rng = random(2026);
  sky(ctx, rng);
  for (let x = 240; x < width; x += 480) floodlight(ctx, x);
  roof(ctx);
  tier(ctx, 300, 5, rng);
  rect(ctx, 0, 458, width, 26, '#9aa3bd', 3);
  rect(ctx, 0, 484, width, 24, '#2c3556');
  tier(ctx, 508, 5, rng);
  rect(ctx, 0, 666, width, grassTop - 62 - 666, '#9aa3bd', 3);
  // Apagar el público para que jugadores y pelota resalten.
  rect(ctx, 0, 0, width, grassTop, 'rgba(24, 18, 59, .27)');
  hoardings(ctx);
  pitch(ctx);
}
